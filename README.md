# EduShare – Full Stack Web Application

## Project Overview
EduShare is a full-stack web application built using React.js, PHP, and MySQL.  
It provides a secure authentication system using Email OTP verification and demonstrates real-world full-stack development.

##  Tech Stack
- Frontend: React.js  
- Backend: PHP  
- Database: MySQL  
- Hosting: InfinityFree  
- Version Control: GitHub  


## How It Works
1. User logs in using email and password  
2. System verifies credentials from database  
3. OTP is generated and stored in backend  
4. User enters OTP for verification  
5. On successful verification, user is logged in  


##  Features
- User Login Authentication  
- OTP Verification System  
- Resend OTP Functionality  
- Secure Password Handling  
- Backend API Integration  
- Live Deployment  


## Database Schema

### Users Table
- id (Primary Key)  
- email  
- password  

### OTP Verification Table
- id (Primary Key)  
- email (Foreign Key)  
- otp  
- created_at  

##  Challenges Faced
- Free hosting (InfinityFree) does not support PHPMailer (SMTP)  
- Faced issues with sending OTP emails so, replaced mail with API response

## Solution
- Implemented OTP system using backend API response instead of email (in simple, in live deployment OTP doesnt come to mail it just a API response) 
- Maintained same authentication flow for demonstration  


## Future Improvements
- Integrate real email services (Brevo/Mailgun)  
- Improve UI/UX  
- Add more advanced features  

##  Project Links
- 🌐 Live Project: http://edushareweb.infinityfreeapp.com  

## Conclusion
This project helped me understand full-stack development, authentication systems, API handling, and real-world deployment challenges.

##  Author
Tripurala Spandana