package com.zingapp.backend.service;

import com.zingapp.backend.model.User;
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

                    return new ConversationDTO(
                            msg.getConversationId(),
                            otherUserName,
                            msg.getContent(),
                            msg.getTimestamp(),
                            otherUserId
                    );
                })
                .sorted((a, b) -> b.getLatestTimestamp().compareTo(a.getLatestTimestamp()))
                .collect(Collectors.toList());
    }

    public Long getOrCreateConversation(Long userId1, Long userId2) {
        // Hent meldinger mellom brukerne
        List<Message> existing = messageRepository.findMessagesBetweenUsers(userId1, userId2);

        if (!existing.isEmpty()) {
            return existing.get(0).getConversationId();
        }

        // Opprett ny conversationId
        Long newConversationId = System.currentTimeMillis();

        // Opprett tom melding for å etablere samtalen
        Message newMessage = new Message();
        newMessage.setConversationId(newConversationId);

        User sender = new User();
        sender.setId(userId1);
        newMessage.setSender(sender);

        User receiver = new User();
        receiver.setId(userId2);
        newMessage.setReceiver(receiver);

        newMessage.setContent("");
        newMessage.setTimestamp(LocalDateTime.now());

        messageRepository.save(newMessage);

        return newConversationId;
    }
}