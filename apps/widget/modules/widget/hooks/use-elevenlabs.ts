import { useConversation } from "@elevenlabs/react";
import { useCallback, useState } from "react";

interface TranscriptMessage {
  role: "user" | "assistant";
  text: string;
}

export const useElevenLabs = () => {
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);

  const conversation = useConversation({
    onConnect: () => {
      console.log("ElevenLabs: Connected");
      setTranscript([]);
    },
    onDisconnect: () => {
      console.log("ElevenLabs: Disconnected");
    },
    onMessage: (message) => {
      if (message.source === "ai" && typeof message.message === "string") {
        setTranscript((prev) => [
          ...prev,
          { role: "assistant", text: message.message },
        ]);
      } else if (message.source === "user" && typeof message.message === "string") {
        setTranscript((prev) => [
          ...prev,
          { role: "user", text: message.message },
        ]);
      }
    },
    onError: (error) => {
      console.error("ElevenLabs Error:", error);
    },
  });

  const isConnected = conversation.status === "connected";
  const isConnecting = conversation.status === "connecting";
  const isSpeaking = conversation.isSpeaking;

  const startCall = useCallback(async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });

      const agentId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;
      if (!agentId) {
        console.error("Missing NEXT_PUBLIC_ELEVENLABS_AGENT_ID");
        return;
      }

      await conversation.startSession({
        agentId,
      });
    } catch (error) {
      console.error("Failed to start ElevenLabs conversation:", error);
    }
  }, [conversation]);

  const endCall = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  return {
    isSpeaking,
    isConnecting,
    isConnected,
    transcript,
    startCall,
    endCall,
  };
};
