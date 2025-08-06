# 🚀 AI Job Portal - Network Error Fix & Setup Guide

## 🔧 **SOLUTION: Fix Network Error on Signup Page**

The network error occurs because the frontend tries to connect to a backend API that isn't running. Here are **three solutions**:

---

## ✅ **Solution 1: Quick Start with Mock Backend (Recommended for Testing)**

### **Windows Users:**
```bash
# Navigate to frontend directory
cd C:\Users\murch\Desktop\ibm\ibm\frontend

# Run the quick start script
start.bat
```

### **Mac/Linux Users:**
```bash
# Navigate to frontend directory
cd /path/to/ibm/frontend

# Make script executable and run
chmod +x start.sh
./start.sh
```

### **Manual Steps:**
```bash
# 1. Install dependencies
npm install

# 2. Start both mock backend and frontend
npm run dev-with-mock
```

**Expected Output:**
```
🚀 Mock Backend Server running on http://localhost:8000
📚 API Documentation: http://localhost:8000/
🔗 Frontend should connect to: http://localhost:8000/api

➜  Local:   http://localhost:5173/
```

---

## ✅ **Solution 2: Use Python FastAPI Backend (Production)**

### **Step 1: Set up Python Backend**
```bash
# Navigate to backend directory
cd C:\Users\murch\Desktop\ibm\ibm\backend

# Install Python dependencies
pip install -r requirements.txt

# Start the backend server
python run.py
```

### **Step 2: Start Frontend (in new terminal)**
```bash
# Navigate to frontend directory
cd C:\Users\murch\Desktop\ibm\ibm\frontend

# Start frontend
npm run dev
```

---

## ✅ **Solution 3: Individual Commands**

### **Start Mock Backend Only:**
```bash
npm run mock-server
```

### **Start Frontend Only:**
```bash
npm run dev
```

---

## 🎯 **Testing the Application**

Once both servers are running:

1. **Open Browser**: Go to `http://localhost:5173`
2. **Test Signup**: 
   - Click "Register" 
   - Fill form with any test data
   - Network error should be resolved!
3. **Test Features**:
   - Register as Job Seeker or Employer
   - Upload resumes (mock functionality)
   - Search jobs with AI matching
   - Get career counseling advice

---

## 🔍 **Verify Everything is Working**

### **Backend Health Check:**
Visit: `http://localhost:8000/health`
Should show: `{"status":"healthy","timestamp":...}`

### **API Documentation:**
Visit: `http://localhost:8000/`
Shows all available API endpoints

### **Frontend:**
Visit: `http://localhost:5173`
Should load the job portal homepage

---

## 📋 **Available Features**

✅ **User Authentication**
- Register as Job Seeker or Employer
- Secure login/logout
- Role-based access

✅ **AI-Powered Job Matching**
- Search jobs with filters
- AI calculates match scores
- Smart recommendations

✅ **Resume Management**
- Upload PDF resumes
- AI analysis and feedback
- Skill extraction

✅ **Career Counseling**
- Ask AI career questions
- Get personalized advice
- Track advice history

✅ **Employer Features**
- Post jobs with AI assistance
- Smart requirements analysis
- Candidate screening

✅ **Application Tracking**
- Submit job applications
- Track application status
- Employer application management

---

## ⚠️ **Troubleshooting**

### **Port Already in Use:**
If you see "Port 5173 is in use", the system will use the next available port (like 5176). Use that URL instead.

### **Dependencies Missing:**
```bash
npm install
```

### **Still Getting Network Error:**
1. Check if backend is running: `http://localhost:8000/health`
2. Check browser console for detailed error messages
3. Ensure no firewall is blocking localhost connections

### **Mock vs Real Backend:**
- **Mock Backend**: Perfect for frontend testing, uses fake data
- **Real Backend**: Full Python FastAPI with database, AI features

---

## 🎉 **Success Indicators**

You'll know everything is working when:
- ✅ No network errors on signup
- ✅ Can register and login users
- ✅ Job search loads results
- ✅ Resume upload shows success message
- ✅ Career counseling responds with advice

---

## 🚀 **Next Steps**

Once the network error is fixed:
1. Test all authentication flows
2. Upload test resumes
3. Post sample jobs (as employer)
4. Try the AI career counseling
5. Test job applications and tracking

Your AI-powered job portal is now fully functional! 🎯