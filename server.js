import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Middleware
import { verifyToken, isAdmin } from "./middleware/authMiddleware.js";

// Routes
import logRoutes from "./routes/logs.js";
import propertyRoutes from "./routes/property.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import authRoutes from "./routes/auth.js";

// Supabase client
import { createClient } from "@supabase/supabase-js";
import fetch from "node-fetch";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Supabase client with fallback for development
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase environment variables!');
  console.error('Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file');
  console.error('Or set them in your Vercel environment variables');
  
  // For development, you can continue but Supabase won't work
  if (process.env.NODE_ENV === 'development') {
    console.warn('⚠️  Running in development mode without Supabase');
  }
}

// Configure global fetch for Supabase
globalThis.fetch = fetch;

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-key',
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

const app = express();

// Enable CORS
app.use(cors({
  origin: process.env.NODE_ENV === "production" ? false : true,
  credentials: true
}));

// Body parser
app.use(express.json());

// Static folder for uploads (only in development)
if (process.env.NODE_ENV !== 'production') {
  app.use("/uploads", express.static("uploads"));
}

// Serve static files from React build
app.use(express.static(path.join(__dirname, "client/dist")));

/* ============================
   ROUTES
   ============================ */

// API routes - Order matters! More specific routes first
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/properties/available", verifyToken, propertyRoutes);
app.use("/api/logs", verifyToken, isAdmin, logRoutes);
app.use("/api/properties", verifyToken, isAdmin, propertyRoutes);

// Health check endpoint for Vercel
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    supabase: !!supabaseUrl
  });
});

// Test Supabase connection
app.get("/api/test-supabase", async (req, res) => {
  try {
    console.log('🧪 Testing Supabase connection...');
    console.log('URL:', supabaseUrl);
    console.log('Key:', supabaseKey ? '✅ Set' : '❌ Missing');
    
    // Test 1: Basic connection test
    console.log('🔍 Testing basic connection...');
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .limit(1);
    
    if (error) {
      console.error('❌ Supabase test failed:', error);
      return res.json({ 
        success: false, 
        error: error.message,
        errorType: error.constructor.name,
        supabaseUrl: !!supabaseUrl,
        supabaseKey: !!supabaseKey
      });
    }
    
    console.log('✅ Supabase test successful!');
    res.json({ 
      success: true, 
      message: 'Supabase connection working',
      data: data
    });
  } catch (err) {
    console.error('💥 Supabase test error:', err);
    
    // Try a simple HTTP test
    try {
      console.log('🌐 Testing basic HTTP connectivity...');
      const response = await fetch(supabaseUrl);
      console.log('✅ HTTP test successful, status:', response.status);
    } catch (httpErr) {
      console.error('❌ HTTP test failed:', httpErr.message);
    }
    
    res.json({ 
      success: false, 
      error: err.message,
      errorType: err.constructor.name,
      supabaseUrl: !!supabaseUrl,
      supabaseKey: !!supabaseKey
    });
  }
});

// Serve React app for all other routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/dist", "index.html"));
});

/* ============================
   START SERVER
   ============================ */

// Only start the server if we're not in Vercel
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`🌐 Frontend available at http://localhost:${PORT}`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV}`);
    console.log(`📊 Supabase: ${supabaseUrl ? '✅ Configured' : '❌ Not configured'}`);
  });
}

// Export for Vercel
export default app;
