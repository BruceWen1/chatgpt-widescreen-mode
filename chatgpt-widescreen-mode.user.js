// ==UserScript==
// @name         ChatGPT Widescreen Mode
// @name:zh-CN   ChatGPT 全宽显示
// @namespace    http://tampermonkey.net/
// @version      0.1.0
// @description  Expand the conversation area in ChatGPT on the web to make better use of wider screens
// @description:zh-CN 扩大网页版 ChatGPT 的对话显示区域，在较宽的屏幕上利用更多空间
// @author       Bruce
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=chatgpt.com
// @grant        GM_addStyle
// ==/UserScript==

(function () {
    "use strict";

    const customCSS = `
        /* Override the conversation content width. */
        div[class*="thread-content-max-width"] {
            --thread-content-max-width: 96% !important;
            max-width: 96% !important;
        }

        /* Expand the message content containers. */
        .text-base {
            max-width: 100% !important;
        }

        /* Adjust the composer width. */
        form {
            max-width: 96% !important;
        }

        /* Keep centered main content horizontally aligned. */
        main .mx-auto {
            margin-left: auto !important;
            margin-right: auto !important;
        }

        /* Reduce horizontal container padding on small screens. */
        @media (max-width: 768px) {
            div[class*="px-"] {
                padding-left: 8px !important;
                padding-right: 8px !important;
            }
        }

        /* Expand user message bubbles. */
        [data-message-author-role="user"] > div > div {
            max-width: 100% !important;
        }

        /* Keep table frames within the message content width. */
        [data-d-component="table"],
        [data-message-author-role="assistant"] div[class*="tableContainer"],
        div[class*="TableFrame-"] {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            margin-inline: 0 !important;
            overflow: visible !important;
            box-sizing: border-box !important;
        }

        /* Enable horizontal scrolling for wide tables within the viewport. */
        [data-d-table-viewport],
        [data-message-author-role="assistant"] div[class*="tableWrapper"],
        div[class*="TableViewport-"] {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            margin-inline: 0 !important;
            padding-inline: 0 !important;
            scroll-padding-inline: 0 !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            box-sizing: border-box !important;
            scrollbar-width: thin !important;
            -webkit-overflow-scrolling: touch;
        }

        /* Center tables that fit and align wider tables to the scrollable start. */
        [data-d-table-viewport] table,
        [data-message-author-role="assistant"] div[class*="tableWrapper"] table,
        div[class*="TableViewport-"] table {
            width: max-content !important;
            min-width: 0 !important;
            max-width: none !important;
            margin-inline: auto !important;
            table-layout: auto !important;
        }

        /* Limit standalone images to the content width and 40rem. */
        div[class*="DilRenderer-"] img[style*="aspect-ratio"]:not(
            [data-d-image-frame] img,
            [data-d-component="card"] img,
            [data-d-has-border] img
        ) {
            display: block !important;
            width: auto !important;
            height: auto !important;
            max-width: min(100%, 40rem) !important;
            margin-inline: auto !important;
            object-fit: contain !important;
        }

        /* Scale images to fit their card containers and center them. */
        div[class*="DilRenderer-"] :is(
            [data-d-image-frame],
            [data-d-component="card"],
            [data-d-has-border]
        ) img[style*="aspect-ratio"] {
            display: block !important;
            width: 100% !important;
            height: 100% !important;
            min-width: 0 !important;
            min-height: 0 !important;
            max-width: 100% !important;
            max-height: 100% !important;
            object-fit: contain !important;
            object-position: center !important;
        }

    `;

    // Inject the widescreen styles.
    GM_addStyle(customCSS);
}());
