package com.zingapp.backend.controller;

import com.zingapp.backend.dto.MessageDTO;
import com.zingapp.backend.model.Message;
import com.zingapp.backend.model.User;
import com.zingapp.backend.service.MessageService;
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
        User sender = new User();
        sender.setId(dto.getSenderUserId());

        User receiver = new User();
        receiver.setId(dto.getReceiverUserId());

        Message message = new Message(
                dto.getConversationId(),
                dto.getContent(),
                LocalDateTime.now(),
                sender,
                receiver
        );

        return ResponseEntity.ok(messageService.createMessage(message));
    }

    @GetMapping("/conversation/{id}")
    public List<Message> getMessagesByConversation(@PathVariable Long id) {
        return messageService.getMessagesByConversationId(id);
    }
}
