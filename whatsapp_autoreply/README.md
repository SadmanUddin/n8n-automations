# WhatsApp Auto Reply (n8n)

This n8n automation automatically sends a reply when a WhatsApp message is received and no manual response is sent within 1 minute.

## How it works

1. Incoming message received  
2. Status set to `pending`  
3. Wait for 1 minute  
4. If no manual reply → send auto reply  
5. If manual reply detected → stop  

## Example Reply

> Hey, this is Sadman’s personal AI agent.  
> Sadman is currently busy or offline.  
> He will reply as soon as possible.

## Requirements

- n8n  
- Google Sheets  
- Webhook