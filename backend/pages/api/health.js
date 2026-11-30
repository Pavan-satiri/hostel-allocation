export default function handler(req, res) {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Hostel Inventory & Allocation Next.js API',
    framework: 'Next.js 14 API Routes',
    version: '1.0.0'
  });
}
