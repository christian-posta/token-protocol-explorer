"use client";

import { useState } from "react";
import { Copy, Check, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const HEADER_TOOLTIPS: Record<string, string> = {
  Authorization: "OAuth 1.0a signed Authorization header containing oauth_* parameters and HMAC-SHA1 signature",
  "Content-Type": "Media type of the request or response body",
  Location: "Redirect target URL (used in 302 responses)",
  "WWW-Authenticate": "Authentication challenge from the server",
  "Poppy-Session": "Poppy: per-request JWT signed by the agent's delegated key; carries the delegation (poppy_dlg) and names the agent, session and pseudonymous user",
  "Poppy-Version": "Poppy: protocol version, fixed for the whole session",
  "Poppy-Extensions": "Poppy: extensions in use for this session (RFC 9651 list)",
  DPoP: "RFC 9449 proof-of-possession JWT, signed by the key the access token is bound to",
  "Idempotency-Key": "Lets the server deduplicate retried writes",
  Signature: "RFC 9421: signature bytes, one per label",
  "Signature-Input": "RFC 9421: covered components and parameters, one entry per signature label",
  "Accept-Signature": "RFC 9421 §5.1: the signature the server wants (label, components, parameters)",
  "Signature-Agent": "Web Bot Auth: per signature label, the https URL of the signer's key directory (JWK Set)",
  "Content-Digest": "RFC 9530: digest of the message body",
  "oauth_consumer_key": "Identifies the client application (Consumer Key)",
  "oauth_nonce": "Unique random value per request — prevents replay attacks",
  "oauth_signature": "HMAC-SHA1 (or other method) signature computed over the base string",
  "oauth_signature_method": "Algorithm used to generate the signature (e.g. HMAC-SHA1)",
  "oauth_timestamp": "Unix timestamp when the request was made",
  "oauth_token": "The OAuth token (request token or access token)",
  "oauth_version": "OAuth protocol version (always '1.0' for OAuth 1.0a)",
};

const OAUTH_HEADER_KEYS = new Set([
  "authorization",
  "www-authenticate",
]);

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
    >
      {copied ? <Check className="h-3 w-3 text-green-400" /> : <Copy className="h-3 w-3" />}
    </button>
  );
}

function HeaderRow({ name, value, note }: { name: string; value: string; note?: string }) {
  const [open, setOpen] = useState(false);
  const lower = name.toLowerCase();
  const isOAuth = OAUTH_HEADER_KEYS.has(lower);
  const tooltip = HEADER_TOOLTIPS[name];
  const isLong = value.length > 80;

  return (
    <div className={cn("border-b border-border last:border-0", isOAuth && "bg-orange-500/5")}>
      <div className="flex items-start gap-3 px-4 py-2.5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span
              className={cn(
                "text-[11px] font-semibold font-mono",
                isOAuth ? "text-orange-400" : "text-foreground/80"
              )}
            >
              {name}
            </span>
            {isOAuth && (
              <span className="text-[9px] font-medium bg-orange-500/15 text-orange-400 rounded px-1.5 py-0.5">
                OAuth
              </span>
            )}
            {tooltip && (
              <span className="group relative inline-block">
                <span className="cursor-help text-[10px] text-muted-foreground/40 underline decoration-dotted">
                  ?
                </span>
                <span className="pointer-events-none absolute left-full top-0 z-50 ml-2 hidden w-72 rounded-md border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-lg group-hover:block">
                  {tooltip}
                </span>
              </span>
            )}
          </div>
          {note && <p className="text-[11px] text-foreground/60 mb-1 leading-relaxed">{note}</p>}
          {isLong ? (
            <div>
              <p className="text-[11px] font-mono text-muted-foreground break-all">
                {open ? value : value.slice(0, 80) + "…"}
              </p>
              <button
                onClick={() => setOpen((o) => !o)}
                className="flex items-center gap-1 text-[10px] text-muted-foreground/60 hover:text-muted-foreground mt-1"
              >
                {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                {open ? "collapse" : "expand"}
              </button>
            </div>
          ) : (
            <p className="text-[11px] font-mono text-muted-foreground break-all">{value}</p>
          )}
        </div>
        <CopyButton text={value} />
      </div>
    </div>
  );
}

interface HeaderInspectorProps {
  requestHeaders: Record<string, string>;
  responseHeaders: Record<string, string>;
  requestBody?: unknown;
  responseBody?: unknown;
  responseStatus?: number;
  method?: string;
  url?: string;
  kind?: "http" | "local" | "ui";
  headerNotes?: Record<string, string>;
  noResponse?: boolean;
}

export function HeaderInspector({
  requestHeaders,
  responseHeaders,
  requestBody,
  responseBody,
  responseStatus,
  method,
  url,
  kind,
  headerNotes,
  noResponse,
}: HeaderInspectorProps) {
  const [tab, setTab] = useState<"request" | "response">("request");

  if (kind === "local" || kind === "ui") {
    const text = typeof requestBody === "string" ? requestBody : JSON.stringify(requestBody, null, 2);
    return (
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-muted/20 px-4 py-2">
          <span className="text-xs font-medium">{kind === "ui" ? "In the agent's UI (not HTTP)" : "Local operation (nothing on the wire)"}</span>
          <CopyButton text={text ?? ""} />
        </div>
        <pre className="px-4 py-3 text-[11px] font-mono text-muted-foreground overflow-x-auto whitespace-pre-wrap break-all">{text}</pre>
      </div>
    );
  }

  const headers = tab === "request" ? requestHeaders : responseHeaders;
  const body = tab === "request" ? requestBody : responseBody;

  const statusColorClass =
    responseStatus && responseStatus < 300
      ? "text-green-400"
      : responseStatus && responseStatus < 400
      ? "text-blue-400"
      : "text-amber-400";

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border bg-muted/20 px-4 py-2">
        <div className="flex gap-1">
          {(noResponse ? (["request"] as const) : (["request", "response"] as const)).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded px-3 py-1 text-xs font-medium transition-colors",
                tab === t
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        {!!responseStatus && tab === "response" && (
          <span className={`text-xs font-mono font-bold ${statusColorClass}`}>{responseStatus}</span>
        )}
      </div>

      {tab === "request" && method && url && (
        <div className="flex items-baseline gap-2 px-4 py-2.5 border-b border-border bg-muted/5">
          <span className="text-[11px] font-mono font-bold text-foreground/70 shrink-0">{method}</span>
          <span className="text-[11px] font-mono text-sky-400 break-all">{url}</span>
        </div>
      )}

      <div className="divide-y divide-border">
        {Object.entries(headers).length === 0 ? (
          <p className="px-4 py-3 text-xs text-muted-foreground">No headers</p>
        ) : (
          Object.entries(headers).map(([name, value]) => (
            <HeaderRow key={name} name={name} value={value} note={headerNotes?.[name]} />
          ))
        )}
      </div>

      {(body === undefined || body === null) && (
        <p className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
          No body{tab === "request" && method === "GET" ? ": a GET carries none." : "."}
        </p>
      )}

      {body !== undefined && body !== null && (
        <div className="border-t border-border bg-muted/10">
          <div className="px-4 py-2 flex items-center gap-2 border-b border-border">
            <span className="text-xs font-semibold text-muted-foreground">Body</span>
            <CopyButton text={typeof body === "string" ? body : JSON.stringify(body, null, 2)} />
          </div>
          <pre className="px-4 py-3 text-[11px] font-mono text-muted-foreground overflow-x-auto whitespace-pre-wrap break-all">
            {typeof body === "string" ? body : JSON.stringify(body, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
