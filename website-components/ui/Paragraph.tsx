import React from "react";

function Paragraph({ content = 'Welcome' }: { content: string }) {
    return (
        <p className="text-slate-600 leading-relaxed mb-6">{content}</p>
    )
}

export default Paragraph;
