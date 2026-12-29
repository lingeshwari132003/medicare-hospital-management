
pipeline {
    agent any

    environment {
        DOCKER_HOST = 'tcp://localhost:2375'
        COMPOSE_PROJECT_NAME = 'hospital-management'
    }

    stages {

        stage('Build Backend') {
            steps {
                echo 'Building MediCare Backend...'
                bat 'docker compose build backend'
            }
        }

        stage('Build Frontend') {
            steps {
                echo 'Building MediCare Frontend...'
                bat 'docker compose build frontend'
            }
        }

        stage('Deploy MediCare') {
            steps {
                withCredentials([file(credentialsId: 'medicare-env', variable: 'ENV_FILE')]) {
                    script {
                        try {
                            bat 'copy /Y "%ENV_FILE%" ".env"'
                            bat 'docker compose up -d'
                            bat 'docker compose ps'
                        } finally {
                            bat 'if exist .env del /F /Q .env'
                        }
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'MediCare CI/CD Pipeline Completed Successfully!'
        }

        failure {
            echo 'MediCare CI/CD Pipeline Failed!'
        }
    }
}
