"""
FixPrompt Web Application
Flask app factory and API routes
"""

import os
import io
import re
import shutil
import zipfile
from pathlib import Path
from flask import Flask, render_template, jsonify, request, send_from_directory, send_file, current_app
from datetime import datetime

from fixprompt.manager import PromptManager


DEFAULT_PROMPTS_DIR = os.path.expanduser('~/.fixprompt/prompts')
DEFAULT_DATA_DIR = os.path.expanduser('~/.fixprompt/data')


def _get_secret_key():
    key = os.environ.get('SECRET_KEY')
    if not key and os.environ.get('FLASK_ENV') == 'production':
        raise RuntimeError("SECRET_KEY environment variable must be set in production")
    import secrets
    return key or secrets.token_hex(32)


def create_app(prompts_dir=None, data_dir=None):
    """Create and configure the Flask application.

    Path resolution order:
    1. Explicit argument (CLI --prompts / --data)
    2. Environment variable (PROMPTS_DIR / DATA_DIR) — used by Docker/K8s
    3. Default (~/.fixprompt/prompts / ~/.fixprompt/data) — used by pip install
    """
    prompts_path = Path(prompts_dir or os.environ.get('PROMPTS_DIR', DEFAULT_PROMPTS_DIR))
    data_path = Path(data_dir or os.environ.get('DATA_DIR', DEFAULT_DATA_DIR))

    prompts_path.mkdir(parents=True, exist_ok=True)
    data_path.mkdir(parents=True, exist_ok=True)

    # First run: copy bundled starter prompts if directory is empty
    # The .initialized marker prevents re-copying after user deletes all prompts
    initialized_marker = prompts_path / '.initialized'
    if not initialized_marker.exists() and not any(prompts_path.glob('*/*.md')):
        bundled = Path(__file__).parent / 'default_prompts'
        if bundled.is_dir():
            for src_file in bundled.glob('*/*.md'):
                dest = prompts_path / src_file.relative_to(bundled)
                dest.parent.mkdir(parents=True, exist_ok=True)
                if not dest.exists():
                    shutil.copy2(src_file, dest)
    initialized_marker.touch()

    flask_app = Flask(__name__, template_folder='templates')
    flask_app.config['SECRET_KEY'] = _get_secret_key()

    flask_app.prompt_manager = PromptManager(prompts_path, data_path)
    flask_app.data_dir = data_path
    flask_app.prompts_dir = prompts_path

    _register_routes(flask_app)

    return flask_app


def _register_routes(flask_app):
    """Register all API routes on the Flask app"""

    @flask_app.route('/')
    def index():
        """Main page"""
        from fixprompt import __version__
        return render_template('index.html', version=__version__)

    @flask_app.route('/api/categories')
    def api_categories():
        """Get all categories"""
        categories = current_app.prompt_manager.get_categories()
        return jsonify(categories)

    @flask_app.route('/api/prompts')
    def api_prompts():
        """Get all prompts"""
        prompts = current_app.prompt_manager.get_all_prompts()
        return jsonify(prompts)

    @flask_app.route('/api/prompts/<path:prompt_path>')
    def api_prompt_detail(prompt_path):
        """Get detailed prompt content"""
        content = current_app.prompt_manager.get_prompt_content(prompt_path)

        if content is None:
            return jsonify({'error': 'Prompt not found'}), 404

        return jsonify(content)

    @flask_app.route('/api/tags')
    def api_tags():
        """Get all unique tags with counts"""
        prompts = current_app.prompt_manager.get_all_prompts()
        tag_counts = {}
        for prompt in prompts:
            for tag in prompt.get('tags', []):
                tag_counts[tag] = tag_counts.get(tag, 0) + 1
        return jsonify(tag_counts)

    @flask_app.route('/api/search')
    def api_search():
        """Search prompts"""
        query = request.args.get('q', '')
        case_sensitive = request.args.get('case_sensitive', 'false').lower() == 'true'

        if not query:
            return jsonify({'error': 'Query parameter required'}), 400

        results = current_app.prompt_manager.search_prompts(query, case_sensitive)
        return jsonify({
            'query': query,
            'count': len(results),
            'results': results
        })

    @flask_app.route('/api/prompts', methods=['POST'])
    def api_create_prompt():
        """Create a new prompt"""
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON body required'}), 400

        for field in ('category', 'filename', 'title', 'sections'):
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400

        if request.content_length and request.content_length > 1_000_000:
            return jsonify({'error': 'Request too large (max 1MB)'}), 413

        tags = data.get('tags')

        try:
            path = current_app.prompt_manager.create_prompt(
                data['category'], data['filename'], data['title'], data['sections'], tags=tags
            )
            return jsonify({'path': path, 'message': 'Prompt created successfully'}), 201
        except FileExistsError:
            return jsonify({'error': 'Prompt already exists'}), 409
        except ValueError:
            return jsonify({'error': 'Invalid prompt data'}), 400

    @flask_app.route('/api/prompts/<path:prompt_path>', methods=['PUT'])
    def api_update_prompt(prompt_path):
        """Update an existing prompt"""
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON body required'}), 400

        for field in ('title', 'sections'):
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400

        if not isinstance(data.get('sections'), list):
            return jsonify({'error': 'sections must be a list'}), 400
        for section in data.get('sections', []):
            if not isinstance(section, dict) or 'title' not in section or 'prompt' not in section:
                return jsonify({'error': 'Invalid section format'}), 400

        if request.content_length and request.content_length > 1_000_000:
            return jsonify({'error': 'Request too large (max 1MB)'}), 413

        tags = data.get('tags')

        try:
            path = current_app.prompt_manager.update_prompt(prompt_path, data['title'], data['sections'], tags=tags)
            return jsonify({'path': path, 'message': 'Prompt updated successfully'})
        except FileNotFoundError:
            return jsonify({'error': 'Prompt not found'}), 404
        except ValueError:
            return jsonify({'error': 'Invalid prompt data'}), 400

    @flask_app.route('/api/prompts/<path:prompt_path>', methods=['DELETE'])
    def api_delete_prompt(prompt_path):
        """Delete a prompt"""
        delete_empty = request.args.get('delete_empty_category', 'false').lower() == 'true'

        try:
            result = current_app.prompt_manager.delete_prompt(prompt_path, delete_empty)
            return jsonify({'message': 'Prompt deleted successfully', **result})
        except FileNotFoundError:
            return jsonify({'error': 'Prompt not found'}), 404
        except ValueError:
            return jsonify({'error': 'Invalid path'}), 400

    @flask_app.route('/api/prompts/<path:prompt_path>/download')
    def api_download_prompt(prompt_path):
        """Download a prompt as .md file"""
        try:
            file_path = current_app.prompt_manager._validate_path(prompt_path)
        except (ValueError, RuntimeError):
            return jsonify({'error': 'Invalid path'}), 400

        if not file_path.exists() or not file_path.is_file():
            return jsonify({'error': 'Prompt not found'}), 404

        return send_file(file_path, as_attachment=True, download_name=file_path.name)

    @flask_app.route('/api/prompts/import', methods=['POST'])
    def api_import_prompt():
        """Import a .md prompt file"""
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400

        file = request.files['file']
        category = request.form.get('category', '').strip()

        if not file.filename or not file.filename.endswith('.md'):
            return jsonify({'error': 'Only .md files are allowed'}), 400

        if not category:
            return jsonify({'error': 'Category is required'}), 400

        try:
            current_app.prompt_manager._validate_filename(category)
        except ValueError:
            return jsonify({'error': 'Invalid category name'}), 400

        # Read and validate size
        content = file.read()
        if len(content) > 1_000_000:
            return jsonify({'error': 'File too large (max 1MB)'}), 413

        # Sanitize filename - reject hidden files starting with .
        raw_name = os.path.splitext(file.filename)[0]
        if raw_name.startswith('.'):
            return jsonify({'error': 'Hidden files not allowed'}), 400
        safe_name = re.sub(r'[^\w\u00C0-\u024F\u1E00-\u1EFF-]', '-', raw_name).strip('-')
        if safe_name.startswith('.') or not safe_name:
            return jsonify({'error': 'Invalid filename'}), 400

        relative_path = f"{category}/{safe_name}.md"
        try:
            file_path = current_app.prompt_manager._validate_path(relative_path)
        except (ValueError, RuntimeError):
            return jsonify({'error': 'Invalid path'}), 400

        if file_path.exists():
            return jsonify({'error': f'File already exists: {relative_path}'}), 409

        file_path.parent.mkdir(parents=False, exist_ok=True)
        file_path.write_bytes(content)

        return jsonify({'path': relative_path, 'message': 'Prompt imported successfully'}), 201

    @flask_app.route('/api/backup')
    def api_backup():
        """Download all prompts as a ZIP backup"""
        buffer = current_app.prompt_manager.backup_zip()
        timestamp = datetime.now().strftime('%Y-%m-%dT%H%M%S')
        return send_file(
            buffer,
            mimetype='application/zip',
            as_attachment=True,
            download_name=f'fixprompt-backup-{timestamp}.zip'
        )

    @flask_app.route('/api/restore', methods=['POST'])
    def api_restore():
        """Restore prompts from a ZIP backup"""
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400

        file = request.files['file']
        if not file.filename or not file.filename.endswith('.zip'):
            return jsonify({'error': 'Only .zip files are allowed'}), 400

        if request.content_length and request.content_length > 10_000_000:
            return jsonify({'error': 'File too large (max 10MB)'}), 413

        mode = request.form.get('mode', 'skip')
        if mode not in ('skip', 'overwrite'):
            return jsonify({'error': 'Invalid mode. Use "skip" or "overwrite".'}), 400

        zip_bytes = file.read()
        if len(zip_bytes) > 10_000_000:
            return jsonify({'error': 'File too large (max 10MB)'}), 413

        try:
            results = current_app.prompt_manager.restore_from_zip(io.BytesIO(zip_bytes), mode)
        except zipfile.BadZipFile:
            return jsonify({'error': 'Invalid ZIP file'}), 400
        except ValueError:
            return jsonify({'error': 'Invalid restore data'}), 400

        total = len(results['created']) + len(results['overwritten'])
        return jsonify({
            'message': f'Restored {total} prompt(s)',
            **results
        })

    @flask_app.route('/api/settings', methods=['GET'])
    def api_get_settings():
        """Get app settings (shallow merge of defaults + persisted)."""
        settings = current_app.prompt_manager.get_settings()
        return jsonify(settings)

    @flask_app.route('/api/settings', methods=['POST'])
    def api_save_settings():
        """Save app settings with shallow merge into persisted JSON."""
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify({'error': 'JSON body required'}), 400
        allowed = {'theme', 'language', 'colorPrimary', 'colorSecondary', 'contrastWarningDismissed'}
        filtered = {k: v for k, v in data.items() if k in allowed}
        ok = current_app.prompt_manager.save_settings(filtered)
        if not ok:
            return jsonify({'error': 'Failed to save settings'}), 500
        return jsonify({'message': 'Settings saved', 'settings': filtered})

    @flask_app.route('/health')
    def health():
        """Health check endpoint for Kubernetes"""
        from fixprompt import __version__
        return jsonify({
            'status': 'healthy',
            'version': __version__,
            'prompts_dir': str(current_app.prompts_dir),
            'prompts_exists': current_app.prompts_dir.exists(),
            'data_dir': str(current_app.data_dir),
            'data_exists': current_app.data_dir.exists() if current_app.data_dir else False,
            'timestamp': datetime.now().isoformat()
        })

    @flask_app.route('/favicon.ico')
    def favicon():
        """Serve favicon"""
        return send_from_directory(
            os.path.join(flask_app.static_folder, 'images'),
            'fixprompt-logo.svg',
            mimetype='image/svg+xml'
        )


# Module-level app for gunicorn: `gunicorn fixprompt.web:app`
app = create_app()