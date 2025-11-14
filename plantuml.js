(function(global) {
        'use strict';

        function plantUML(url = 'http://www.plantuml.com/plantuml') {
                const render = () => {
                        const plantumlApi = global.PlantUML;
                        if (!plantumlApi || typeof plantumlApi.encode64 !== 'function' || typeof plantumlApi.deflate !== 'function') {
                                return;
                        }

                        const blocks = global.document.querySelectorAll('.language-uml');
                        blocks.forEach((block) => {
                                const codeBlock = block.closest('.code-block');
                                if (!codeBlock) {
                                        return;
                                }

                                const textContent = block.innerText || block.textContent || '';
                                const plantumlText = unescape(encodeURIComponent(textContent));
                                const encoded = plantumlApi.encode64(plantumlApi.deflate(plantumlText, 9));

                                const img = global.document.createElement('img');
                                img.setAttribute('src', `${url}/img/${encoded}`);
                                codeBlock.replaceWith(img);
                        });
                };

                if (global.document.readyState === 'loading') {
                        global.document.addEventListener('DOMContentLoaded', render, { once: true });
                } else {
                        render();
                }
        }

        global.plantUML = plantUML;
})(typeof window !== 'undefined' ? window : globalThis);

