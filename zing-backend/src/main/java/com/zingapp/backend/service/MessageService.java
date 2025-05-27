package com.zingapp.backend.service;

import com.zingapp.backend.dto.ConversationDTO;
import com.zingapp.backend.model.Message;
import com.zingapp.backend.repository.MessageRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    // Oppretter en ny melding med tidsstempel
    public Message createMessage(Message message) {
        message.setTimestamp(LocalDateTime.now());
        return messageRepository.save(message);
    }

    // Henter alle meldinger i en gitt samtale
    public List<Message> getMessagesByConversationId(Long conversationId) {
        return messageRepository.findByConversationId(conversationId);
    }

    // Henter en oversikt over samtaler for en gitt bruker (brukes i conversation-listen)
    public List<ConversationDTO> getConversationsOverview(Long userId) {
        // Hent alle meldinger der brukeren er enten sender eller mottaker
        List<Message> allMessages = messageRepository.findMessagesByUser(userId);

        // Behold kun den nyeste meldingen per samtale
        Map<Long, Message> latestMessages = new HashMap<>();

        for (Message msg : allMessages) {
            Long conversationId = msg.getConversationId();
            if (!latestMessages.containsKey(conversationId) ||
                    msg.getTimestamp().isAfter(latestMessages.get(conversationId).getTimestamp())) {
                latestMessages.put(conversationId, msg);
            }
        }

        // Konverter til ConversationDTO
        return latestMessages.values().stream()
                .map(msg -> {
                    String otherUserName;
                    Long otherUserId;

                    if (msg.getSender().getId().equals(userId)) {
                        otherUserName = msg.getReceiver().getFirstName();
                        otherUserId = msg.getReceiver().getId();
                    } else {
                        otherUserName = msg.getSender().getFirstName();
                        otherUserId = msg.getSender().getId();
                    }

                    ConversationDTO dto = new ConversationDTO(
                            msg.getConversationId(),
                            otherUserName,
                            msg.getContent(),
                            msg.getTimestamp()
                    );
                    dto.setOtherUserId(otherUserId);
                    return dto;
                })
                .sorted((a, b) -> b.getLatestTimestamp().compareTo(a.getLatestTimestamp()))
                .collect(Collectors.toList());
    }
}