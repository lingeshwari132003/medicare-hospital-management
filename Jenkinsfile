
pipeline {
    agent any

    environment {
        DOCKER_HOST = 'tcp://localhost:2375'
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

        stage('Build Completed') {
            steps {
                echo 'MediCare Docker images built successfully!'
            }
        }
    }
}
