import React, { useState } from "react";
import { View,Text, TextInput, Button, ScrollView } from "react-native";
import { GoogleGenerativeAI } from "@google/generative-ai";
export default function HomeScreen({navigation}:any){
    const GeminiScreen = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const genAI = new GoogleGenerativeAI("YOUR API KEY");
 const generateText = async () => {
    setLoading(true);
    try {
      // Use 'gemini-1.5-flash' for fast responses or 'gemini-1.5-pro' for complex tasks
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
      const result = await model.generateContent(input);
      const text = result.response.text();
      setResponse(text);
    } catch (error) {
      console.error("Error generating content:", error);
      setResponse("Error: Unable to fetch response.");
    } finally {
      setLoading(false);
    }
  };
    return (
        <View style={{ padding: 20, flex: 1 }}>
      <TextInput
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, padding: 5 }}
        placeholder="Ask Gemini..."
        value={input}
        onChangeText={setInput}
      />
      <Button title={loading ? "Generating..." : "Submit"} onPress={generateText} disabled={loading} />
      <ScrollView style={{ marginTop: 20 }}>
        <Text>{response}</Text>
      </ScrollView>
    </View>
    );
  };
  return <GeminiScreen />;
}