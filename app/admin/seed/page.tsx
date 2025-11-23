'use client';

import { useState } from 'react';
import { addProduct } from '../../lib/firestore';
import { sampleProductData } from '../../lib/firestore/sampleData';

export default function AdminSeedPage() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const seedDatabase = async () => {
    if (isSeeding) return;
    
    setIsSeeding(true);
    setProgress(0);
    setLogs([]);
    
    addLog('🌱 Starting database seeding...');
    
    try {
      for (let i = 0; i < sampleProductData.length; i++) {
        const product = sampleProductData[i];
        addLog(`Adding product ${i + 1}/${sampleProductData.length}: ${product.name}`);
        
        const productId = await addProduct(product);
        
        if (productId) {
          addLog(`✅ Successfully added: ${product.name} (ID: ${productId})`);
        } else {
          addLog(`❌ Failed to add: ${product.name}`);
        }
        
        setProgress(((i + 1) / sampleProductData.length) * 100);
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      addLog('✨ Database seeding completed successfully!');
    } catch (error) {
      addLog(`❌ Error during seeding: ${error}`);
      console.error('Seeding error:', error);
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="glass p-8 rounded-2xl">
          <h1 className="text-4xl font-display font-bold text-[var(--text-primary)] mb-4">
            🔧 Admin - Database Seeding
          </h1>
          <p className="text-[var(--text-secondary)] mb-8">
            Populate your Firestore database with sample products to get started.
          </p>

          <div className="mb-8">
            <button
              onClick={seedDatabase}
              disabled={isSeeding}
              className="btn-primary px-8 py-4 text-white font-bold uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed rounded-lg"
            >
              {isSeeding ? `Seeding... ${Math.round(progress)}%` : 'Seed Database'}
            </button>
          </div>

          {progress > 0 && (
            <div className="mb-8">
              <div className="w-full bg-[var(--surface)] rounded-full h-4 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-[var(--text-secondary)] text-sm mt-2 text-center">
                {Math.round(progress)}% Complete
              </p>
            </div>
          )}

          <div className="bg-[var(--surface)] rounded-lg p-6 max-h-96 overflow-y-auto">
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">Logs</h2>
            {logs.length === 0 ? (
              <p className="text-[var(--text-muted)]">No logs yet. Click &quot;Seed Database&quot; to begin.</p>
            ) : (
              <div className="space-y-2 font-mono text-sm">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className={`${
                      log.includes('✅')
                        ? 'text-green-400'
                        : log.includes('❌')
                        ? 'text-red-400'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {log}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <h3 className="text-yellow-400 font-bold mb-2">⚠️ Important Notes:</h3>
            <ul className="text-[var(--text-secondary)] text-sm space-y-1 list-disc list-inside">
              <li>This will add {sampleProductData.length} sample products to your Firestore database</li>
              <li>Make sure your Firebase configuration is properly set up in .env.local</li>
              <li>Running this multiple times will create duplicate products</li>
              <li>You can delete products from Firebase Console if needed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
