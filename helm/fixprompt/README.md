# FixPrompt Helm Chart

This Helm chart deploys FixPrompt on Kubernetes with version management and easy configuration.

## Prerequisites

- Kubernetes 1.19+
- Helm 3.0+
- PV provisioner support in the underlying infrastructure (or use hostPath for local development)

## Installing the Chart

### Quick Install (Development)

```bash
# From the webapp directory
helm install fixprompt ./helm/fixprompt

# Or specify namespace
helm install fixprompt ./helm/fixprompt -n fixprompt --create-namespace
```

### Production Install with Custom Values

```bash
# Create a custom values file
cat > my-values.yaml <<EOF
replicaCount: 3

image:
  repository: your-registry/fixprompt
  tag: "1.0.0"

secret:
  secretKey: "your-production-secret-key-here"

persistence:
  data:
    hostPath:
      enabled: false
      path: ""
    storageClass: "your-storage-class"

ingress:
  enabled: true
  className: "nginx"
  hosts:
    - host: fixprompt.yourdomain.com
      paths:
        - path: /
          pathType: Prefix
  tls:
    - secretName: fixprompt-tls
      hosts:
        - fixprompt.yourdomain.com
EOF

# Install with custom values
helm install fixprompt ./helm/fixprompt -f my-values.yaml -n fixprompt --create-namespace
```

## Configuration

The following table lists the configurable parameters of the FixPrompt chart and their default values.

### Application Settings

| Parameter | Description | Default |
|-----------|-------------|---------|
| `replicaCount` | Number of replicas | `2` |
| `image.repository` | Image repository | `fixprompt` |
| `image.tag` | Image tag | `latest` |
| `image.pullPolicy` | Image pull policy | `IfNotPresent` |
| `config.flaskEnv` | Flask environment | `production` |
| `config.port` | Application port | `5000` |
| `secret.secretKey` | Secret key for Flask | `change-me-in-production` |

### Service Settings

| Parameter | Description | Default |
|-----------|-------------|---------|
| `service.type` | Kubernetes service type | `ClusterIP` |
| `service.port` | Service port | `80` |
| `service.targetPort` | Container port | `5000` |

### Ingress Settings

| Parameter | Description | Default |
|-----------|-------------|---------|
| `ingress.enabled` | Enable ingress | `false` |
| `ingress.className` | Ingress class name | `nginx` |
| `ingress.hosts` | Ingress hosts | `[{host: fixprompt.local, paths: [{path: /, pathType: Prefix}]}]` |
| `ingress.tls` | TLS configuration | `[]` |

### Persistence Settings

| Parameter | Description | Default |
|-----------|-------------|---------|
| `persistence.prompts.enabled` | Enable prompts PVC | `true` |
| `persistence.prompts.size` | Prompts PVC size | `500Mi` |
| `persistence.prompts.storageClass` | Storage class | `""` |
| `persistence.prompts.hostPath.enabled` | Use hostPath | `false` |
| `persistence.data.enabled` | Enable data PVC | `true` |
| `persistence.data.size` | Data PVC size | `1Gi` |
| `persistence.data.hostPath.enabled` | Use hostPath for data | `true` |
| `persistence.data.hostPath.path` | HostPath location | `/path/to/your/data` |

### Resource Settings

| Parameter | Description | Default |
|-----------|-------------|---------|
| `resources.limits.cpu` | CPU limit | `500m` |
| `resources.limits.memory` | Memory limit | `512Mi` |
| `resources.requests.cpu` | CPU request | `100m` |
| `resources.requests.memory` | Memory request | `128Mi` |

### Autoscaling Settings

| Parameter | Description | Default |
|-----------|-------------|---------|
| `autoscaling.enabled` | Enable HPA | `false` |
| `autoscaling.minReplicas` | Minimum replicas | `2` |
| `autoscaling.maxReplicas` | Maximum replicas | `10` |
| `autoscaling.targetCPUUtilizationPercentage` | Target CPU % | `80` |

## Upgrading the Chart

```bash
# Upgrade with default values
helm upgrade fixprompt ./helm/fixprompt -n fixprompt

# Upgrade with custom values
helm upgrade fixprompt ./helm/fixprompt -f my-values.yaml -n fixprompt

# Upgrade with specific version
helm upgrade fixprompt ./helm/fixprompt --set image.tag=1.0.1 -n fixprompt
```

## Uninstalling the Chart

```bash
helm uninstall fixprompt -n fixprompt
```

## Examples

### Example 1: Local Development with HostPath

```yaml
# dev-values.yaml
replicaCount: 1

persistence:
  prompts:
    hostPath:
      enabled: true
      path: /path/to/your/prompts
  data:
    hostPath:
      enabled: true
      path: /path/to/data

resources:
  limits:
    cpu: 200m
    memory: 256Mi
```

```bash
helm install fixprompt ./helm/fixprompt -f dev-values.yaml
```

### Example 2: Production with LoadBalancer

```yaml
# prod-values.yaml
replicaCount: 3

image:
  repository: myregistry.io/fixprompt
  tag: "1.0.0"

secret:
  secretKey: "super-secret-production-key"

service:
  type: LoadBalancer

persistence:
  prompts:
    hostPath:
      enabled: false
    storageClass: "fast-ssd"
  data:
    hostPath:
      enabled: false
    storageClass: "standard"

autoscaling:
  enabled: true
  minReplicas: 3
  maxReplicas: 10

resources:
  limits:
    cpu: 1000m
    memory: 1Gi
  requests:
    cpu: 500m
    memory: 512Mi
```

```bash
helm install fixprompt ./helm/fixprompt -f prod-values.yaml -n production --create-namespace
```

### Example 3: With Ingress and TLS

```yaml
# ingress-values.yaml
ingress:
  enabled: true
  className: "nginx"
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt-prod
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
  hosts:
    - host: fixprompt.example.com
      paths:
        - path: /
          pathType: Prefix
  tls:
    - secretName: fixprompt-tls
      hosts:
        - fixprompt.example.com
```

```bash
helm install fixprompt ./helm/fixprompt -f ingress-values.yaml -n fixprompt --create-namespace
```

## Helm Commands Cheat Sheet

```bash
# List all releases
helm list -n fixprompt

# Get release status
helm status fixprompt -n fixprompt

# Get release values
helm get values fixprompt -n fixprompt

# Get all release information
helm get all fixprompt -n fixprompt

# Rollback to previous version
helm rollback fixprompt -n fixprompt

# Rollback to specific revision
helm rollback fixprompt 1 -n fixprompt

# Show history
helm history fixprompt -n fixprompt

# Dry run (test without installing)
helm install fixprompt ./helm/fixprompt --dry-run --debug -n fixprompt

# Template (render templates locally)
helm template fixprompt ./helm/fixprompt

# Package the chart
helm package ./helm/fixprompt

# Lint the chart
helm lint ./helm/fixprompt
```

## Version Management

Helm provides built-in version management:

```bash
# Install version 1.0.0
helm install fixprompt ./helm/fixprompt --set image.tag=1.0.0 -n fixprompt

# Upgrade to 1.0.1
helm upgrade fixprompt ./helm/fixprompt --set image.tag=1.0.1 -n fixprompt

# Check history
helm history fixprompt -n fixprompt

# Rollback if needed
helm rollback fixprompt 1 -n fixprompt
```

## Troubleshooting

### Check Pod Status
```bash
kubectl get pods -n fixprompt
kubectl describe pod <pod-name> -n fixprompt
kubectl logs <pod-name> -n fixprompt
```

### Check Service
```bash
kubectl get svc -n fixprompt
kubectl describe svc fixprompt -n fixprompt
```

### Check PVC
```bash
kubectl get pvc -n fixprompt
kubectl describe pvc fixprompt-data-pvc -n fixprompt
```

### Test Health Endpoint
```bash
kubectl port-forward svc/fixprompt 8080:80 -n fixprompt
curl http://localhost:8080/health
```

## Support

For issues or questions, please refer to the main documentation or open an issue in the repository.
