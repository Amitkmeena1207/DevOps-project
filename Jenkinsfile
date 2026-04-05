pipeline {
    agent any

    environment {
        // Assume Docker credentials are saved in Jenkins as 'dockerhub-credentials'
        DOCKER_CREDS = 'dockerhub-credentials'
        DOCKER_USER = 'yourdockerhubusername'
        IMAGE_TAG = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Clone Repository') {
            steps {
                checkout scm
                echo 'Code cloned successfully.'
            }
        }

        stage('Build Docker Images') {
            steps {
                script {
                    sh 'docker build -t $DOCKER_USER/user-service:$IMAGE_TAG ./user-service'
                    sh 'docker build -t $DOCKER_USER/product-service:$IMAGE_TAG ./product-service'
                    sh 'docker build -t $DOCKER_USER/order-service:$IMAGE_TAG ./order-service'
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                script {
                    withCredentials([usernamePassword(credentialsId: env.DOCKER_CREDS, passwordVariable: 'DOCKER_PASS', usernameVariable: 'DOCKER_USERNAME')]) {
                        sh 'echo $DOCKER_PASS | docker login -u $DOCKER_USERNAME --password-stdin'
                        sh 'docker push $DOCKER_USER/user-service:$IMAGE_TAG'
                        sh 'docker push $DOCKER_USER/product-service:$IMAGE_TAG'
                        sh 'docker push $DOCKER_USER/order-service:$IMAGE_TAG'
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    // This assumes Jenkins has access to kubectl configured with context
                    // Replace 'latest' tag with the built version dynamically
                    sh "sed -i 's/latest/$IMAGE_TAG/g' k8s/*.yaml"
                    sh 'kubectl apply -f k8s/'
                    echo 'Deployment complete!'
                }
            }
        }
    }
}
