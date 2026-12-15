declare global {
    namespace JSX {
        interface IntrinsicElements {
            'interact-element': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
                'data-interact-key'?: string;
            };
        }
    }
}
export {};
//# sourceMappingURL=global.d.ts.map