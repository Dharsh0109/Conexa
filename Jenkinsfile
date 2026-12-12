
stage('Push to Docker Hub') {
    steps {
        withCredentials([usernamePassword(
            credentialsId: 'dockerhub-credentials',
            usernameVariable: 'DOCKERHUB_USER',
            passwordVariable: 'DOCKERHUB_TOKEN'
        )]) {
            powershell '''
                $env:DOCKERHUB_TOKEN |
                & $env:DOCKER login -u $env:DOCKERHUB_USER --password-stdin

                if ($LASTEXITCODE -ne 0) {
                    exit 1
                }

                & $env:DOCKER push "$env:IMAGE_NAME:$env:BUILD_NUMBER"

                if ($LASTEXITCODE -ne 0) {
                    exit 1
                }

                & $env:DOCKER push "$env:IMAGE_NAME:latest"

                if ($LASTEXITCODE -ne 0) {
                    exit 1
                }

                & $env:DOCKER logout
            '''
        }
    }
}
