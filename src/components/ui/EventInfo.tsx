import { Button } from "@/components/ui/button.tsx";
import { EventResponse } from "@/lib/types.ts";

interface EventInfoProps {
  event: EventResponse | null;
}

export const EventInfo = ({ event }: EventInfoProps) => {
  return (
    <aside className="w-full max-w-sm bg-white rounded-md shadow-sm p-3 flex flex-col gap-2">
      {/* event header image */}
      {event?.headerImageUrl ? (
        <img
          className="rounded-md h-32 object-cover w-full"
          src={event.headerImageUrl}
          alt={event.namePub}
        />
      ) : (
        <div className="bg-zinc-100 rounded-md h-32" />
      )}
      {/* event name */}
      <h1 className="text-xl text-zinc-900 font-semibold">
        {event?.namePub ?? "Loading event..."}
      </h1>
      {/* event description */}
      <p className="text-sm text-zinc-500">
        {event?.description ?? "Fetching description..."}
      </p>
      {/* add to calendar button */}
      <Button variant="secondary" disabled={!event}>
        Add to calendar
      </Button>
    </aside>
  );
};
