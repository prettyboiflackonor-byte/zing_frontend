package com.zingapp.backend.controller;

import com.zingapp.backend.dto.ConversationDTO;
import com.zingapp.backend.model.Message;
import com.zingapp.backend.service.MessageService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {

    private final MessageService messageService;

    public ConversationController(MessageService messageService) {
        this.messageService = messageService;
    }

    // Endepunkt for å hente samtaleoversikt for en gitt bruker
    // Forventet kall fra frontend: GET /api/conversations?userId=1
    @GetMapping
    public List<ConversationDTO> getConversationsOverview(@RequestParam Long userId) {
        return messageService.getConversationsOverview(userId);
    }

    // Endepunkt for å hente alle meldinger i en bestemt samtale
    // Forventet kall fra frontend: GET /api/conversations/{conversationId}
    @GetMapping("/{conversationId}")
    public List<Message> getMessagesByConversationId(@PathVariable Long conversationId) {
        return messageService.getMessagesByConversationId(conversationId);
    }
}