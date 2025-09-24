import {
    Stack,
    Heading,
    Text,
    AspectRatio,
    Image,
    Spinner,
    Alert,
} from "@chakra-ui/react";

interface ResultViewProps {
    loading: boolean;
    error: string | null;
    data: any;
}

export default function ResultView({ loading, error, data }: ResultViewProps) {
    if (loading) {
        return (
            <Stack align="center" my={6}>
                <Spinner size="xl" />
                <Text>Loading…</Text>
            </Stack>
        );
    }

    if (error) {
        return (
            <Alert.Root status="error">
                <Alert.Indicator />
                <Alert.Content>
                    <Alert.Title>Invalid Fields</Alert.Title>
                    <Alert.Description>
                        {error}
                    </Alert.Description>
                </Alert.Content>
            </Alert.Root>
        );
    }

    if (data) {
        return (
            <Stack gap={4}>
                <Heading as="h2" size="lg">
                    {data.title}
                </Heading>
                <Text fontSize="sm" color="gray.500">
                    {data.date}
                </Text>
                {data.media_type === "image" && (
                    <AspectRatio ratio={16 / 9}>
                        <Image src={data.url} alt={data.title} borderRadius="md" />
                    </AspectRatio>
                )}
                <Text>{data.explanation}</Text>
            </Stack>
        );
    }

    return null;
}
