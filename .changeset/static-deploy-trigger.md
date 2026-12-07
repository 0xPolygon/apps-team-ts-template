---
'@polygonlabs/example-frontend': patch
---

Replace the reference deploy workflow with a trigger for the shared static deploy workflow

The reference `deploy.yaml` is now `static-deploy-trigger.yml`, a consumer copy that calls the shared
workflow. Staging deploys on a push to the default branch and production on the package's release tag.
The build runs in a job that receives no secret, so the public build-time values are passed from
repository variables.
