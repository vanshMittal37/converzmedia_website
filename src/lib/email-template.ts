export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildInquiryEmailHtml(input: {
  heading: string;
  tagline: string;
  formName?: string;
  submittedAt?: string;
  rows: Array<[string, string]>;
}): string {
  const metaRows: Array<[string, string]> = [];
  if (input.formName) {
    metaRows.push(["Form Name", input.formName]);
  }
  if (input.submittedAt) {
    metaRows.push(["Submitted At", input.submittedAt]);
  }

  const allRows = [...metaRows, ...input.rows];

  const tableRows = allRows
    .map(
      ([label, val], index) => `
        <tr style="background:${index % 2 === 0 ? "#ffffff" : "#FBF6F0"};">
          <td style="padding:12px 16px;border-bottom:1px solid #EFE4D8;font-weight:700;color:#17171A;width:190px;vertical-align:top;font-size:13px;">${escapeHtml(label)}</td>
          <td style="padding:12px 16px;border-bottom:1px solid #EFE4D8;color:#3F3B36;vertical-align:top;font-size:14px;word-break:break-word;">${escapeHtml(val).replace(/\n/g, "<br/>")}</td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(input.heading)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background:#F5ECE1;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:640px;margin:0 auto;border-collapse:collapse;border:1px solid #E7DDD1;border-radius:16px;overflow:hidden;background:#ffffff;box-shadow:0 8px 24px rgba(14,14,16,0.08);">
      <tr>
        <td style="background:#0E0E10;padding:26px 28px;border-bottom:3px solid #F07A1A;">
          <p style="margin:0 0 8px;color:#F7A23B;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;">Converz Media &bull; New Submission</p>
          <h1 style="margin:0;color:#ffffff;font-size:22px;line-height:1.3;font-weight:800;">${escapeHtml(input.heading)}</h1>
          <p style="margin:6px 0 0;color:#B9B3AC;font-size:13px;">${escapeHtml(input.tagline)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0;">
          <table role="presentation" style="width:100%;border-collapse:collapse;background:#ffffff;line-height:1.5;">
            ${tableRows}
          </table>
        </td>
      </tr>
      <tr>
        <td style="background:#0E0E10;padding:16px 28px;font-size:12px;color:#B9B3AC;line-height:1.5;">
          Submitted securely via the Converz Media website. Reply directly to respond to the visitor.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildAutoReplyEmailHtml(input: {
  recipientName: string;
  summary: string;
  contactEmail: string;
  brandName: string;
  tagline: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Thank you for contacting ${escapeHtml(input.brandName)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background:#F5ECE1;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
    <table role="presentation" style="width:100%;max-width:560px;margin:0 auto;border-collapse:collapse;border:1px solid #E7DDD1;border-radius:16px;overflow:hidden;background:#ffffff;">
      <tr>
        <td style="background:#0E0E10;padding:22px 26px;border-bottom:3px solid #F07A1A;">
          <p style="margin:0;color:#ffffff;font-size:18px;font-weight:800;">${escapeHtml(input.brandName)}</p>
          <p style="margin:4px 0 0;color:#F7A23B;font-size:12px;font-weight:600;">${escapeHtml(input.tagline)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:26px;color:#3F3B36;font-size:14px;line-height:1.65;">
          <h2 style="margin:0 0 12px;color:#17171A;font-size:20px;">Thank you for reaching out, ${escapeHtml(input.recipientName)}.</h2>
          <p style="margin:0 0 14px;">${escapeHtml(input.summary)}</p>
          <p style="margin:0 0 14px;">Our team reviews every submission and will respond shortly from <a href="mailto:${escapeHtml(input.contactEmail)}" style="color:#DB6410;font-weight:600;">${escapeHtml(input.contactEmail)}</a>.</p>
          <p style="margin:22px 0 0;color:#756E66;font-size:13px;">&mdash; ${escapeHtml(input.brandName)}<br/>${escapeHtml(input.tagline)}</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
