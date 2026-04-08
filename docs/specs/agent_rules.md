## **agent_rules.md**

### **Allowed Scope**

- /panels/*
- /config/*
- /styles/theme.css

### **Restricted**

- /core/* (read-only unless explicitly overridden)

---

### **Agent Capabilities**

- Discover panels
- Create/update/delete panels
- Modify manifests
- Trigger actions
- Reconfigure layout
- Connect events between panels

---

### **Critical Rules**

1. **Never modify /core without explicit instruction**
2. **Always update manifest when changing panel behavior**
3. **Prefer creating new panels over mutating unrelated ones**
4. **Use system APIs, not raw file edits when possible**