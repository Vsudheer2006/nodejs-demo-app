# Node.js CI/CD Pipeline Project

## Project Overview
This project demonstrates automated CI/CD using
GitHub Actions and Docker.

## Technologies Used
- Node.js
- Git and GitHub
- GitHub Actions
- Docker
- Docker Hub

## Application
A simple Node.js HTTP application running on port 3000.

## Automated Testing
Run tests using:

npm install
npm test

## Docker Build
docker build -t nodejs-demo-app:v1 .

## Docker Run
docker run -d -p 3000:3000 nodejs-demo-app:v1

## CI/CD Workflow
1. Developer pushes code to GitHub.
2. GitHub Actions runs automated tests.
3. Docker image is built.
4. Image is pushed to Docker Hub.

## Docker Hub Image
sudheerv2006/nodejs-demo-app:latest

## GitHub Repository
https://github.com/Vsudheer2006/nodejs-demo-app
Jenkins automatic trigger test
