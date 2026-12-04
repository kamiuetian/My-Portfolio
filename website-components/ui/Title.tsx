import React from "react";

function Title({ title = 'Welcome' }: { title: string }) {
    return (
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 mb-4">{title}</h2>
    )
}

export default Title;
