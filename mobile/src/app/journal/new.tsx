import { useRouter } from "expo-router";
import { useFootprints } from "@/data/repository";
import { JournalForm } from "@/features/journal/JournalForm";

export default function NewJournalRoute() {
  const router = useRouter();
  const { addJournal } = useFootprints();
  return (
    <JournalForm
      initial={{ title: "", body: "", visitId: null }}
      submitLabel="Save entry"
      onCancel={() => router.back()}
      onSubmit={(value) => {
        addJournal(value);
        router.back();
      }}
    />
  );
}
