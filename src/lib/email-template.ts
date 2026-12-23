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
  rows: Array<[string, string]>;
}): string {
  const tableRows = input.rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0b1b3f;width:190px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;color:#334155;vertical-align:top;">${escapeHtml(val).replace(/\n/g, "<br/>")}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;background:#ffffff;">
      <div style="background:#0b1b3f;padding:22px 26px;">
        <h1 style="margin:0;color:#ffffff;font-size:20px;line-height:1.3;">${escapeHtml(input.heading)}</h1>
        <p style="margin:6px 0 0;color:#38bdf8;font-size:13px;font-weight:600;">${escapeHtml(input.tagline)}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;font-size:14px;line-height:1.5;">
        ${tableRows}
      </table>
      <div style="background:#f8fafc;padding:12px 26px;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;">
        Submitted via ConverzMedia website. Reply directly to respond to the sender.
      </div>
    </div>
  `;
}

export function buildAutoReplyEmailHtml(input: {
  recipientName: string;
  summary: string;
  contactEmail: string;
  brandName: string;
  tagline: string;
}): string {
  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#334155;line-height:1.6;">
      <h2 style="color:#0b1b3f;margin-bottom:12px;">Thank you for reaching out, ${escapeHtml(input.recipientName)}.</h2>
      <p>${escapeHtml(input.summary)}</p>
      <p>Our team reviews every submission and will respond shortly from <a href="mailto:${escapeHtml(input.contactEmail)}" style="color:#0A7E82;">${escapeHtml(input.contactEmail)}</a>.</p>
      <p style="margin-top:24px;color:#64748b;font-size:13px;">— ${escapeHtml(input.brandName)}<br/>${escapeHtml(input.tagline)}</p>
    </div>
  `;
}
