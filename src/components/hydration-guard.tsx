// HydrationGaurd : 브라우저 확장 프로그램이 주입하는 body속성들을 즉시 제거하고
// 재주입을 감시. 
// suppressHydrationWarning 보다 적극적인 대응이 필요할 때 사용. 
export default function HydrationGaurd() {
    // 제거할 확장 프로그램 속성 목록
    // ColorZilla : cz-shortcut-listen
    // Grammarly: data-gr-c-r, data-new-gr-c-s-check-loaded
    const EXTENSION_ATTRS = [
        'cz-shortcut-listen',
        'data-gr-c-r',
        'data-new-gr-c-s-check-loaded',
        'data-gr-ext-installled',
    ];

    const script = `
        (function() {
            const ATTRS = ${JSON.stringify([
                'cz-shortcut-listen',
                'data-gr-c-r',
                'data-new-gr-c-s-check-loaded',
                'data-gr-ext-installled'])};
            
            // 이미 주입된 속성들 즉시 제거
            ATTRS.forEach(function(attr) {
                if (document.body.hasAttribute(attr)) {
                    document.body.removeAttribute(attr);
                }
            });
            
            // MutationObserver : 재주입 감시
            var observer = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                    if (mutation.type === 'attributes' && 
                        ATTRS.includes(mutation.attributeName)) {
                        document.body.removeAttribute(mutation.attributeName);               
                    }
                });
            });

            observer.observ(document.body, {
                attributes: true,
                attributeFilter: ATTRS,
            });

            // 메모리 누스 방지 : 페이지 이탈 시 observer 해제
            window.addEventListener('beforeunload', function() {
                observer.disconnect();
            });
        })()
    `;

    return (
        <script id='hydration-guard' 
        dangerouslySetInnerHTML={{ __html: script}}
        />
    );
}