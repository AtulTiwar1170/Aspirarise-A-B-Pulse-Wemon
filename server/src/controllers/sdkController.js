const fs = require('fs');
const path = require('path');

// @desc Serve the SDK JavaScript file
// @route GET /sdk
exports.serveSDK = (req, res) => {
  const sdkPath = path.join(__dirname, 'sdkContent.js');
  
  res.setHeader('Content-Type', 'application/javascript');
  
  // We wrap it in a try-catch to read the content or just stream it
  try {
    let content = fs.readFileSync(sdkPath, 'utf8');
    
    // Inject API Base URL from environment if provided
    const apiBaseUrl = process.env.API_BASE_URL || '';
    content = content.replace('__API_BASE_URL_PLACEHOLDER__', apiBaseUrl);
    
    res.send(content);
  } catch (error) {
    res.status(500).send('console.error("Aspirarise SDK failed to load");');
  }
};
