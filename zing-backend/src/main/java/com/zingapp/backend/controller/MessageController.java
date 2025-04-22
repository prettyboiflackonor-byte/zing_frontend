package com.zingapp.backend.controller;

import com.example.Messages.dto.MessageDTO;
import com.example.Messages.model.Message;
import com.example.Messages.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping
    public ResponseEntity<Message> createMessage(@RequestBody @Valid MessageDTO dto) {
        Message message = new Message(
                dto.getConversationId(),
                dto.getContent(),
                LocalDateTime.now(),
                dto.getSenderUserId(),
                dto.getReceiverUserId()
        );
        return ResponseEntity.ok(messageService.createMessage(message));
    }

    @GetMapping("/conversation/{id}")
    public List<Message> getMessagesByConversation(@PathVariable Long id) {
        return messageService.getMessagesByConversationId(id);
    }
}