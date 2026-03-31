export default function emailBody({
  fullName,
}: {
  fullName: string;
}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Build with AI Registration Confirmed</title>
</head>
<body style="margin:0;background:#f7f5ee;font-family:Arial,Helvetica,sans-serif;color:#151515;">
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="padding:32px 14px;background:linear-gradient(180deg,#f7f5ee 0%,#f3f0e6 100%);">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="max-width:600px;width:100%;background:#ffffff;border:2px solid #111111;border-radius:24px;overflow:hidden;box-shadow:0 8px 0 #111111,0 24px 42px rgba(17,17,17,0.12);">
          <tr>
            <td style="padding:18px 22px;background:#313131;">
              <div style="height:8px;border-radius:999px;background:linear-gradient(90deg,#4285f4 0%,#fbbc05 50%,#34a853 100%);"></div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 26px 28px;">
              <div style="display:inline-block;margin:0 0 14px;padding:8px 12px;border:1.5px solid #111111;border-radius:999px;background:#ffffff;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#151515;box-shadow:0 3px 0 #111111;">
                Build with AI
              </div>
              <h1 style="margin:0 0 16px;font-size:30px;line-height:1.1;color:#151515;">
                Registration confirmed
              </h1>
              <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin:0 0 18px;background:linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,247,242,0.98));border:1.5px solid #d5d4ca;border-radius:14px;">
                <tr>
                  <td style="padding:18px 18px 16px;font-size:15px;line-height:1.7;color:#2f2f2f;">
                    <p style="margin:0 0 10px;">Hey <strong>${fullName}</strong>,</p>
                    <p style="margin:0 0 10px;">You have been registered successfully.</p>
                    <p style="margin:0;">Don't forget to show up to the event.</p>
                  </td>
                </tr>
              </table>
              <div style="display:inline-block;padding:12px 18px;border:1.5px solid #111111;border-radius:10px;background:linear-gradient(135deg,#2f7cf7 0%,#4285f4 56%,#6fa8ff 100%);color:#ffffff;font-size:13px;font-weight:700;box-shadow:0 4px 0 #111111;">
                See you there
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px;background:#f3f3ee;border-top:1px solid #d8d6cd;color:#4b4b4b;font-size:12px;text-align:center;">
              GDG Constantine • Build with AI
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
