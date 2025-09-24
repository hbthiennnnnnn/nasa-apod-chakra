import { Stack, Input, Button, Field } from "@chakra-ui/react";

interface DateFormProps {
  date: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export default function DateForm({ date, onChange, onSubmit }: DateFormProps) {
  return (
    <Stack direction="row" mb={6}>
      <Field.Root>
        <Field.Label>Select Date</Field.Label>
        <Input
          type="date"
          value={date}
          onChange={(e) => onChange(e.target.value)}
        />
      </Field.Root>
      <Button colorScheme="blue" alignSelf="end" onClick={onSubmit}>
        Load
      </Button>
    </Stack>
  );
}
