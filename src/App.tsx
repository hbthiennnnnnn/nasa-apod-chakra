import { Container } from "@chakra-ui/react";
import { useState } from "react";
import Header from "./components/Header";
import DateForm from "./components/DateForm";
import ResultView from "./components/ResultView";
import { useApod } from "./hooks/useApod";

function App() {
  const [date, setDate] = useState("");
  const { data, loading, error, fetchApod } = useApod();

  return (
    <Container maxW="container.md" py={6}>
      <Header />
      <DateForm date={date} onChange={setDate} onSubmit={() => fetchApod(date)} />
      <ResultView loading={loading} error={error} data={data} />
    </Container>
  );
}

export default App;
