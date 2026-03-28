const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Send a professional daily report email
 * @param {string} to - Recipient email
 * @param {string} userName - User name
 * @param {Array} projects - Array of project objects with stats
 */
exports.sendDailyReport = async (to, userName, projects) => {
  const projectRows = projects.map(p => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: bold;">${p.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee;">${p.stats.pageviews}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee;">${p.stats.conversions}</td>
      <td style="padding: 12px; border-bottom: 1px solid #eee; color: #f59e0b; font-weight: bold;">${p.stats.activeFlags}</td>
    </tr>
  `).join('');

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 20px; overflow: hidden;">
      <div style="background: #f59e0b; padding: 30px; text-align: center; color: white;">
        <h1 style="margin: 0; font-size: 24px; text-transform: uppercase; letter-spacing: 2px;">Aspirarise</h1>
        <p style="margin: 5px 0 0; opacity: 0.8; font-size: 12px; font-weight: bold; letter-spacing: 1px;">24-HOUR PERFORMANCE SATELLITE</p>
      </div>
      <div style="padding: 30px;">
        <h2 style="margin-top: 0;">Hi ${userName},</h2>
        <p style="color: #666; font-size: 14px; line-height: 1.6;">Here is your daily performance summary for all your active projects. Our AI sensors have aggregated the last 24 hours of user behavior.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px;">
          <thead>
            <tr style="background: #f9f9f9; text-align: left;">
              <th style="padding: 12px; border-bottom: 2px solid #eee;">Project</th>
              <th style="padding: 12px; border-bottom: 2px solid #eee;">Pageviews</th>
              <th style="padding: 12px; border-bottom: 2px solid #eee;">Conversions</th>
              <th style="padding: 12px; border-bottom: 2px solid #eee;">Active Flags</th>
            </tr>
          </thead>
          <tbody>
            ${projectRows}
          </tbody>
        </table>

        <div style="margin-top: 40px; padding: 20px; background: #fffbeb; border-radius: 15px; border: 1px solid #fef3c7;">
          <p style="margin: 0; font-size: 12px; color: #92400e; font-weight: bold;">AI PRO-TIP:</p>
          <p style="margin: 5px 0 0; font-size: 13px; color: #b45309;">Looks like the conversion rate is stable. Try enabling a new A/B experiment on your highest traffic site to boost engagement!</p>
        </div>

        <div style="margin-top: 40px; text-align: center;">
          <a href="${process.env.CLIENT_URL}/settings" style="background: #f59e0b; color: white; padding: 12px 25px; border-radius: 12px; text-decoration: none; font-weight: bold; font-size: 13px; display: inline-block;">View Dashboard</a>
        </div>
      </div>
      <div style="background: #f9f9f9; padding: 20px; text-align: center; border-top: 1px solid #eee;">
        <p style="margin: 0; font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: 1px;">Aspirarise Intelligence Hub &copy; 2026</p>
        <p style="margin: 5px 0 0; font-size: 10px; color: #999;">You received this because email alerts are enabled in your settings.</p>
      </div>
    </div>
  `;

  return transporter.sendMail({
    from: `"Aspirarise Bot" <${process.env.SMTP_FROM}>`,
    to,
    subject: `🚀 Daily Performance Report - Aspirarise`,
    html,
  });
};

/**
 * Send contact form submission to support/sales
 * @param {Object} data - { name, email, subject, message }
 */
exports.sendContactEmail = async (data) => {
  const { name, email, message } = data;
  
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 20px; overflow: hidden;">
      <div style="background: #000; padding: 30px; text-align: center; color: white;">
        <h1 style="margin: 0; font-size: 24px; text-transform: uppercase; letter-spacing: 2px;">Inquiry: Enterprise Sales</h1>
        <p style="margin: 5px 0 0; opacity: 0.8; font-size: 10px; font-weight: bold;">ASPIRARISE BUSINESS SOLUTIONS</p>
      </div>
      <div style="padding: 30px;">
        <p style="font-size: 14px; color: #666; margin-bottom: 25px;">You have received a new enterprise inquiry via the Aspirarise Pricing Page.</p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 12px; margin-bottom: 25px;">
          <p style="margin: 0; font-size: 12px; color: #999; font-weight: bold; text-transform: uppercase;">Sender Details</p>
          <p style="margin: 5px 0 0; font-size: 16px; font-weight: bold; color: #333;">${name}</p>
          <p style="margin: 2px 0 0; font-size: 14px; color: #f59e0b;">${email}</p>
        </div>

        <p style="margin: 0; font-size: 12px; color: #999; font-weight: bold; text-transform: uppercase;">Message Body</p>
        <div style="margin-top: 10px; font-size: 15px; color: #333; line-height: 1.6; white-space: pre-wrap; padding: 15px; border-left: 4px solid #f59e0b; background: #fffbeb;">
          ${message}
        </div>

        <div style="margin-top: 40px; text-align: center;">
          <a href="mailto:${email}" style="background: #000; color: white; padding: 12px 25px; border-radius: 12px; text-decoration: none; font-weight: bold; font-size: 13px; display: inline-block;">Reply to Lead</a>
        </div>
      </div>
      <div style="background: #f9f9f9; padding: 20px; text-align: center; border-top: 1px solid #eee;">
        <p style="margin: 0; font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: 1px;">Aspirarise CRM Gateway &copy; 2026</p>
      </div>
    </div>
  `;

  return transporter.sendMail({
    from: `"Sales Gateway" <${process.env.SMTP_FROM}>`,
    to: process.env.SALES_EMAIL,
    subject: `💼 New Enterprise Inquiry from ${name}`,
    html,
  });
};
