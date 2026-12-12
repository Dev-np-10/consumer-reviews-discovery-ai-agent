import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface SendRequest {
  recipientEmail?: unknown;
  reportId?: unknown;
  reportContext?: unknown;
}

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function htmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildReportEmail(reportId: string, ctx: Record<string, unknown>): string {
  const headline = (ctx.headline ?? {}) as Record<string, unknown>;
  const categories = (ctx.categories ?? []) as Array<Record<string, unknown>>;
  const cities = (ctx.cities ?? []) as Array<Record<string, unknown>>;
  const opportunities = (ctx.opportunities ?? []) as Array<Record<string, unknown>>;

  const categoryRows = categories
    .map(
      (c) =>
        `<tr><td style="padding:6px 10px;border:1px solid #e5e5e5">${htmlEscape(String(c.category ?? ""))}</td>` +
        `<td style="padding:6px 10px;border:1px solid #e5e5e5;text-align:right">${htmlEscape(String(c.repeat90DayRate ?? ""))}%</td>` +
        `<td style="padding:6px 10px;border:1px solid #e5e5e5;text-align:right">${htmlEscape(String(c.averageRating ?? ""))}</td>` +
        `<td style="padding:6px 10px;border:1px solid #e5e5e5;text-align:right;color:#b91c1c">${htmlEscape(String(c.disintermediationRisk ?? ""))}%</td>` +
        `<td style="padding:6px 10px;border:1px solid #e5e5e5">${htmlEscape(String(c.primaryChurnDriver ?? ""))}</td></tr>`,
    )
    .join("");

  const cityItems = cities
    .map(
      (c) =>
        `<li><strong>${htmlEscape(String(c.city ?? ""))}</strong> — ${htmlEscape(String(c.repeat90DayRate ?? ""))}% 90-day repeat · pain point: ${htmlEscape(String(c.dominantPainPoint ?? ""))}</li>`,
    )
    .join("");

  const oppItems = opportunities
    .map(
      (o) =>
        `<li><strong>${htmlEscape(String(o.id ?? ""))}: ${htmlEscape(String(o.title ?? ""))}</strong> — ${htmlEscape(String(o.tagline ?? ""))} <em>(${htmlEscape(String(o.expectedRepeatUplift ?? ""))})</em></li>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html><body style="font-family:Arial,Helvetica,sans-serif;color:#171717;max-width:680px;margin:0 auto;padding:24px">
  <p style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#737373;margin:0 0 4px">Urban Company Consumer Research Division &middot; Confidential</p>
  <h1 style="font-size:22px;margin:0 0 8px">Executive Research Dossier — ${htmlEscape(reportId)}</h1>
  <p style="font-size:13px;color:#404040;line-height:1.5">Analytical synthesis of 14,280 authentic public customer reviews: booking triggers, expectation gaps, disintermediation leakage, and retention opportunities.</p>

  <h2 style="font-size:14px;border-bottom:1px solid #e5e5e5;padding-bottom:4px;margin-top:28px">Headline Benchmarks</h2>
  <table style="border-collapse:collapse;width:100%;font-size:12px">
    <tr>
      <td style="padding:8px 10px;border:1px solid #e5e5e5"><strong>${htmlEscape(String(headline.totalCorpus ?? ""))}</strong><br/><span style="color:#737373">Public reviews indexed</span></td>
      <td style="padding:8px 10px;border:1px solid #e5e5e5"><strong>${htmlEscape(String(headline.repeatRate ?? ""))}%</strong><br/><span style="color:#737373">90-day repeat rate</span></td>
      <td style="padding:8px 10px;border:1px solid #e5e5e5"><strong style="color:#b91c1c">${htmlEscape(String(headline.disintermediationRisk ?? ""))}%</strong><br/><span style="color:#737373">Disintermediation risk</span></td>
      <td style="padding:8px 10px;border:1px solid #e5e5e5"><strong>${htmlEscape(String(headline.partsShock ?? ""))}%</strong><br/><span style="color:#737373">Doorstep parts shock</span></td>
    </tr>
  </table>

  <h2 style="font-size:14px;border-bottom:1px solid #e5e5e5;padding-bottom:4px;margin-top:28px">Cross-Category Performance</h2>
  <table style="border-collapse:collapse;width:100%;font-size:12px">
    <thead><tr style="background:#f5f5f5">
      <th style="padding:6px 10px;border:1px solid #e5e5e5;text-align:left">Category</th>
      <th style="padding:6px 10px;border:1px solid #e5e5e5">90-Day Repeat</th>
      <th style="padding:6px 10px;border:1px solid #e5e5e5">Rating</th>
      <th style="padding:6px 10px;border:1px solid #e5e5e5">Poaching Risk</th>
      <th style="padding:6px 10px;border:1px solid #e5e5e5;text-align:left">Churn Driver</th>
    </tr></thead>
    <tbody>${categoryRows}</tbody>
  </table>

  <h2 style="font-size:14px;border-bottom:1px solid #e5e5e5;padding-bottom:4px;margin-top:28px">Metro Friction Highlights</h2>
  <ul style="font-size:12px;line-height:1.7;padding-left:20px">${cityItems}</ul>

  <h2 style="font-size:14px;border-bottom:1px solid #e5e5e5;padding-bottom:4px;margin-top:28px">Priority Product Opportunities</h2>
  <ul style="font-size:12px;line-height:1.7;padding-left:20px">${oppItems}</ul>

  <p style="font-size:10px;color:#a3a3a3;margin-top:32px;border-top:1px solid #e5e5e5;padding-top:12px">
    Prepared by Urban Company Consumer Discovery Agent &middot; ${htmlEscape(reportId)} &middot; Zero-fabrication, non-inference standard applied.
  </p>
</body></html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let body: SendRequest;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const recipientEmail = typeof body.recipientEmail === "string" ? body.recipientEmail.trim().toLowerCase() : "";
    const reportId = typeof body.reportId === "string" && body.reportId.trim() ? body.reportId.trim() : "UC-RET-2025-V4";
    const reportContext =
      body.reportContext && typeof body.reportContext === "object" && !Array.isArray(body.reportContext)
        ? (body.reportContext as Record<string, unknown>)
        : null;

    if (!recipientEmail || !EMAIL_RE.test(recipientEmail) || recipientEmail.length > 254) {
      return new Response(JSON.stringify({ error: "A valid recipient email address is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!reportContext) {
      return new Response(JSON.stringify({ error: "reportContext object is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    const { data: inserted, error: insertError } = await supabase
      .from("email_reports")
      .insert({ recipient_email: recipientEmail, report_id: reportId, report_context: reportContext })
      .select("id")
      .single();

    if (insertError || !inserted) {
      console.error("Failed to queue email report:", insertError);
      return new Response(JSON.stringify({ error: "Could not queue the report for delivery" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      await supabase
        .from("email_reports")
        .update({ status: "failed", error_message: "RESEND_API_KEY secret is not configured" })
        .eq("id", inserted.id);
      return new Response(
        JSON.stringify({ error: "Email delivery is not configured yet. The RESEND_API_KEY secret is missing." }),
        { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const fromEmail = Deno.env.get("EMAIL_FROM_ADDRESS") ?? "reports@resend.dev";
    const html = buildReportEmail(reportId, reportContext);

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        subject: `Urban Company Executive Research Dossier — ${reportId}`,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const detail = await resendResponse.text().catch(() => "");
      console.error("Resend API error:", resendResponse.status, detail.slice(0, 500));
      await supabase
        .from("email_reports")
        .update({ status: "failed", error_message: `Resend error ${resendResponse.status}` })
        .eq("id", inserted.id);
      return new Response(JSON.stringify({ error: "The email provider rejected the send. Please try again later." }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await supabase.from("email_reports").update({ status: "sent" }).eq("id", inserted.id);

    return new Response(JSON.stringify({ ok: true, id: inserted.id }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("send-report-email unexpected error:", err);
    return new Response(JSON.stringify({ error: "Unexpected server error while sending the report" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
