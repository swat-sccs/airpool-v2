'use client'
import * as React from "react";

import styles from "./SCCSBox.module.css"



export default function CreatePoolButton(props: any){

    const rawContents = props.contents || [];
    const contents: any[] = Array.isArray(rawContents) ? rawContents : [rawContents];
    return (
        <div className={styles.Card + " bg-primary m-auto rounded w-fit"}>
            <div className="flex flex-col gap-[12px]"> {
                contents.map(function(content: any, index: number){
                    return (
                            <div key={index}>
                                {content || "No content specified"}
                            </div>
                    )
                })
            } </div>
        </div>
    );
}