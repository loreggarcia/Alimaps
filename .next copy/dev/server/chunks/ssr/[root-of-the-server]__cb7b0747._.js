module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/docs/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/docs/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/components/docs/markdown-content.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MarkdownContent",
    ()=>MarkdownContent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function MarkdownContent({ content }) {
    // Simple markdown to HTML converter
    // Strip YAML frontmatter if present
    let html = content.replace(/^---[\s\S]*?---\s*/, "");
    // Normalize manual spacing entities into real non-breaking spaces before escaping
    html = html.replace(/&emsp;/g, "\u00A0\u00A0\u00A0\u00A0");
    html = html.replace(/&nbsp;/g, "\u00A0");
    // Escape HTML first (work on plain markdown)
    html = html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    // Headings with IDs
    html = html.replace(/^### (.*?)$/gm, (_, text)=>{
        const id = text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
        return `<h3 id="${id}" class="text-lg font-semibold mt-6 mb-3">${text}</h3>`;
    });
    html = html.replace(/^## (.*?)$/gm, (_, text)=>{
        const id = text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
        return `<h2 id="${id}" class="text-2xl font-bold mt-8 mb-4">${text}</h2>`;
    });
    html = html.replace(/^# (.*?)$/gm, '<h1 class="text-4xl font-bold mb-6">$1</h1>');
    // Restore explicit line breaks written as <br> in markdown
    html = html.replace(/&lt;br\s*\/?&gt;/gi, "<br />");
    // Horizontal rules
    html = html.replace(/^---$/gm, '<hr class="my-6 border-t border-white/60" />');
    // Images (support relative assets -> public)
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src)=>{
        const cleanedSrc = src.replace(/^\.{1,2}\//, "");
        const normalized = cleanedSrc.includes("assets/") ? `/assets/${cleanedSrc.split("/").pop()}` : cleanedSrc;
        return `<img src="${normalized}" alt="${alt}" class="my-4 rounded-md shadow-sm max-w-full" />`;
    });
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>');
    html = html.replace(/__([^_]+)__/g, '<strong class="font-semibold">$1</strong>');
    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
    html = html.replace(/_([^_]+)_/g, '<em class="italic">$1</em>');
    // Code blocks
    html = html.replace(/```([\s\S]*?)```/g, '<pre class="bg-muted p-4 rounded-lg overflow-x-auto my-4"><code>$1</code></pre>');
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="bg-muted px-2 py-1 rounded text-sm font-mono">$1</code>');
    // Lists
    html = html.replace(/^\* (.*?)$/gm, '<li class="ml-6 list-disc">$1</li>');
    html = html.replace(/^- (.*?)$/gm, '<li class="ml-6 list-disc">$1</li>');
    html = html.replace(/^\d+\. (.*?)$/gm, '<li class="ml-6 list-decimal">$1</li>');
    html = html.replace(/((?:<li[^>]*>.*<\/li>\s*)+)/g, (match)=>`<ul class="my-4">${match}</ul>`);
    // Blockquotes (group contiguous lines; support escaped &gt; after HTML escape)
    html = html.replace(/(^&gt;.*(?:\n&gt;.*)*)/gm, (block)=>{
        const lines = block.split("\n").map((line)=>line.replace(/^&gt;\s?/, "").trim()).join(" ");
        return `<blockquote class="my-4 border-l-4 border-primary pl-4 italic">${lines}</blockquote>`;
    });
    // Tables (GitHub-style)
    const tableRegex = /(^\|.+\|\s*\n\|[-:|\s]+\|\s*\n(?:\|.*\|\s*\n)+)/gm;
    html = html.replace(tableRegex, (tableBlock)=>{
        const lines = tableBlock.trim().split("\n").map((line)=>line.trim()).filter(Boolean);
        if (lines.length < 2) return tableBlock;
        const headerCells = lines[0].split("|").map((c)=>c.trim()).filter(Boolean).map((c)=>`<th class="border px-3 py-2 text-left font-semibold" style="border-color: var(--primary); color: var(--foreground);">${c}</th>`).join("");
        const bodyLines = lines.slice(2);
        const body = bodyLines.map((row)=>{
            const cells = row.split("|").map((c)=>c.trim()).filter(Boolean).map((c)=>`<td class="border px-3 py-2 align-top" style="border-color: var(--primary); color: var(--foreground);">${c}</td>`).join("");
            return `<tr>${cells}</tr>`;
        }).join("");
        return `<table class="w-full border-collapse my-4 rounded-md overflow-hidden" style="border: 1px solid var(--primary);"><thead><tr>${headerCells}</tr></thead><tbody>${body}</tbody></table>`;
    });
    // Paragraphs: wrap plain text blocks, leave block elements alone
    const paragraphBlocks = html.split(/\n{2,}/).map((chunk)=>chunk.trim());
    html = paragraphBlocks.map((chunk)=>{
        if (!chunk) return "";
        if (/^<(h\d|ul|ol|table|blockquote|img|pre|hr)/i.test(chunk)) return chunk;
        return `<p class="my-4">${chunk}</p>`;
    }).join("\n");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "prose prose-sm max-w-none dark:prose-invert prose-headings:font-bold prose-a:text-primary prose-a:underline prose-code:text-sm prose-code:font-mono prose-code:bg-muted prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-muted prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto prose-strong:font-semibold prose-em:italic prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic ",
        style: {
            fontSize: "clamp(16px, 1.1vw, 19px)"
        },
        dangerouslySetInnerHTML: {
            __html: html
        }
    }, void 0, false, {
        fileName: "[project]/components/docs/markdown-content.tsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/docs/table-of-contents.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "TableOfContents",
    ()=>TableOfContents
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const TableOfContents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call TableOfContents() from the server but TableOfContents is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/docs/table-of-contents.tsx <module evaluation>", "TableOfContents");
}),
"[project]/components/docs/table-of-contents.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "TableOfContents",
    ()=>TableOfContents
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const TableOfContents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call TableOfContents() from the server but TableOfContents is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/docs/table-of-contents.tsx", "TableOfContents");
}),
"[project]/components/docs/table-of-contents.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$docs$2f$table$2d$of$2d$contents$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/docs/table-of-contents.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$docs$2f$table$2d$of$2d$contents$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/docs/table-of-contents.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$docs$2f$table$2d$of$2d$contents$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/docs/[...slug]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DocPage,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$docs$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/docs.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$docs$2f$markdown$2d$content$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/docs/markdown-content.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$docs$2f$table$2d$of$2d$contents$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/docs/table-of-contents.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
async function generateMetadata({ params }) {
    const { slug } = await params;
    const slugString = slug.join("/");
    const docPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$docs$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDocPath"])(slugString);
    if (!docPath) {
        return {
            title: "Not Found"
        };
    }
    const fileName = docPath.split("/").pop()?.replace(/\.md$/, "").replace(/_/g, " ") || "Document";
    return {
        title: `${fileName} - Documentation`,
        description: `Documentation page for ${fileName}`
    };
}
async function DocPage({ params }) {
    const { slug } = await params;
    const slugString = slug.join("/");
    const content = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$docs$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["readDocContent"])(slugString);
    if (!content) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const headings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$docs$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["extractHeadings"])(content);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$docs$2f$markdown$2d$content$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MarkdownContent"], {
                    content: content
                }, void 0, false, {
                    fileName: "[project]/app/docs/[...slug]/page.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/docs/[...slug]/page.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$docs$2f$table$2d$of$2d$contents$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TableOfContents"], {
                headings: headings
            }, void 0, false, {
                fileName: "[project]/app/docs/[...slug]/page.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/docs/[...slug]/page.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/docs/[...slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/docs/[...slug]/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cb7b0747._.js.map