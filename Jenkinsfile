
pipeline {
    agent any

    environment {
        DOCKER = 'C:\\Users\\Dharshh\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe'
        IMAGE_NAME = 'dharshhh01/conexa-frontend'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Dharsh0109/Conexa.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Build React Application') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Docker Build') {
            steps {
                bat '"%DOCKER%" build -t %IMAGE_NAME%:%BUILD_NUMBER% -t %IMAGE_NAME%:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKERHUB_USER',
                    passwordVariable: 'DOCKERHUB_TOKEN'
                )]) {
                    bat '''
                    @echo off
                    echo %DOCKERHUB_TOKEN% | "%DOCKER%" login -u %DOCKERHUB_USER% --password-stdin
                    if errorlevel 1 exit /b 1

                    "%DOCKER%" push %IMAGE_NAME%:%BUILD_NUMBER%
                    if errorlevel 1 exit /b 1

                    "%DOCKER%" push %IMAGE_NAME%:latest
                    if errorlevel 1 exit /b 1

                    "%DOCKER%" logout
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Conexa frontend image pushed successfully!'
        }
        failure {
            echo 'Conexa frontend pipeline failed. Check the console output.'
        }
    }
}
