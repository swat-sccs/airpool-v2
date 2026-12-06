'use client'
import * as React from "react";

import styles from "./SCCSBox.module.css"

/*
content (string or ReactComponent) - Content to appear inside div
extraClasses (string) - Extra CSS/Tailwind classes to add to content
*/
export default function SCCSBox(props: any){

    const rawContents = props.contents || [];
    const contents: any[] = Array.isArray(rawContents) ? rawContents : [rawContents];

    return (
        <div className={styles.CardBorder + " bg-primary m-auto rounded w-fit"}>
            <div className="flex flex-col gap-[12px]"> {
                contents.map(function(content: any, index: number){
                    return (
                        <div key={index} className={styles.Card + " bg-card-bg flex items-center justify-center text-center rounded " + props.extraClasses}>
                            <div>
                                {content || "No content specified"}
                            </div>
                        </div>
                    )
                })
            } </div>
        </div>
    );
}