"use client"
import { unstable_rethrow } from "next/navigation";
import { useActionState, useState, useTransition, type FormEvent } from "react";
import { createPoolAction, type CreatePoolState } from "./actions";

// One column on phones, label | field grid from md up.
const labelClass = "text-xl md:text-3xl md:text-right";
const fieldClass = "text-lg md:text-2xl md:col-span-4 p-2 border border-black rounded-slight bg-gray-500/30 focus:outline-none focus:ring-2 focus:ring-primary w-full";

export default function CreateForm({ earliest }: { earliest: string }){
    // `formAction` is only used until the page's JavaScript has loaded; `submit` takes over then.
    const [actionState, formAction, actionPending] = useActionState<CreatePoolState, FormData>(createPoolAction, {});
    const [submitted, setSubmitted] = useState<CreatePoolState | null>(null);
    const [submitting, startTransition] = useTransition();
    const { error } = submitted ?? actionState;
    const pending = actionPending || submitting;

    // React empties a form after its action, and a dropped connection replaces the whole page.
    // Sending it from here keeps what was typed in both cases.
    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () => {
            try {
                setSubmitted(await createPoolAction({}, data));
            } catch (error) {
                unstable_rethrow(error); // the redirect after a pool is created
                console.error(error);
                setSubmitted({ error: "Could not reach the server. Check your connection and try again." });
            }
        });
    }

    return(
        <div className="flex flex-col gap-6 md:gap-8 px-4 md:px-[5%] mt-8 md:mt-[5%] w-full max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl md:ml-[20%]">
                Create an Airpool
            </h1>

            <form action={formAction} onSubmit={submit} className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4 md:items-center">
                {error && <p role="alert" className="md:col-start-2 md:col-span-4 text-lg md:text-2xl text-red-700">{error}</p>}

                <label htmlFor="name" className={labelClass}>Pool Name:</label>
                <div className="md:col-span-4"><input name="name" id="name" required maxLength={100} className={`${fieldClass} md:w-[60%]`} /></div>

                <label htmlFor="destination" className={labelClass}>Destination:</label>
                <div className="md:col-span-4"><input name="destination" id="destination" required maxLength={255} placeholder="e.g. PHL Airport" className={`${fieldClass} md:w-[60%] placeholder:text-gray-600`} /></div>

                <label htmlFor="date" className={labelClass}>Date:</label>
                <div className="md:col-span-4"><input type="datetime-local" id="date" name="date" min={earliest} required className={`${fieldClass} md:w-[60%]`} /></div>

                <label htmlFor="transportType" className={labelClass}>Transport Type:</label>
                <div className="md:col-span-4">
                    <select name="transportType" id="transportType" required className={`${fieldClass} md:w-[30%]`}>
                        <option>Uber</option>
                        <option>Lyft</option>
                        <option>Personal Car</option>
                        <option>Taxi</option>
                    </select>
                </div>

                <label htmlFor="seats" className={labelClass}>Available Seats:</label>
                <div className="md:col-span-4"><input name="seats" id="seats" type="number" inputMode="numeric" min={1} max={8} step={1} required className={`${fieldClass} !w-28`} /></div>

                <label htmlFor="meetingPlace" className={labelClass}>Meeting Location:</label>
                <div className="md:col-span-4"><input name="meetingPlace" id="meetingPlace" required maxLength={255} placeholder="e.g. Parrish Circle" className={`${fieldClass} md:w-[60%] placeholder:text-gray-600`} /></div>

                <label htmlFor="payment" className={labelClass}>Payment:</label>
                <div className="md:col-span-4">
                    <select name="payment" id="payment" required className={`${fieldClass} md:w-[30%]`}>
                        <option>Cash</option>
                        <option>Venmo</option>
                        <option>Apple Pay</option>
                        <option>Zelle</option>
                    </select>
                </div>

                <label htmlFor="directions" className={labelClass}>Meeting Directions:</label>
                <div className="md:col-span-4"><textarea name="directions" id="directions" rows={3} maxLength={191} placeholder="e.g. meet by the front steps" className={`${fieldClass} md:w-[60%] placeholder:text-gray-600`} /></div>

                <button type="submit" disabled={pending} className="md:col-start-2 mt-2 p-3 md:p-4 text-xl md:text-2xl rounded-slight border border-black bg-card-bg hover:bg-accent disabled:opacity-50 w-full md:w-auto">
                    {pending ? "Creating…" : "Create pool"}
                </button>
            </form>
        </div>
    );
}
