```groovy
pipeline {

    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t image:latest .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f con || true

                    docker run -d \
                        --name con \
                        -p 80:80 \
                        image:latest
                '''
            }
        }

        stage('Verify Website') {
            steps {
                sh '''
                    sleep 5
                    curl -f http://localhost
                '''
            }
        }

    }
}
