"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '2rem' }}
      >
        <img 
          src="/images/404-robot.png" 
          alt="Confused Robot 404" 
          style={{ width: '250px', height: 'auto', dropShadow: '0 10px 20px rgba(0,0,0,0.2)' }} 
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{ maxWidth: '600px', margin: '0 auto' }}
      >
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
          404: Well, This Is Awkward
        </h1>
        
        <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: '2', marginBottom: '2.5rem' }}>
          <p>I wrote the code.</p>
          <p>I deployed the website.</p>
          <p>I tested the routes.</p>
          <p>And yet, here you are.</p>
          <p style={{ marginTop: '1rem', fontStyle: 'italic', fontWeight: '500', color: 'var(--text-primary)' }}>
            Let's pretend this never happened.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.4 }}
      >
        <Link href="/" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '1.1rem', padding: '12px 24px' }}>
          <Home size={20} /> Take Me Home
        </Link>
      </motion.div>
    </div>
  );
}
