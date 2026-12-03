# ArgoCD

Tiny Node.js (Express) web app deployed to Kubernetes via ArgoCD (GitOps).

```
app/        Node app (src/, public/, test/) + Dockerfile
k8s/        Kubernetes manifests (what ArgoCD watches)
argocd/     The ArgoCD Application that points at k8s/
.github/    CI: build image -> push to GHCR -> bump tag in k8s/
```

Flow: edit `app/` → push → Actions builds `ghcr.io/manas23601/argocd-demo:<sha>` and commits the new tag into `k8s/kustomization.yaml` → ArgoCD sees the change and rolls the pods.
