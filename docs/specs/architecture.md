## **architecture.md**

### **System Layers**

### **1. Shell Runtime (**

### **/core**

### **)**

- Layout engine
- Panel lifecycle
- Registry
- Event bus
- Action executor
- Agent interface

---

### **2. Panel System (**

### **/panels**

### **)**

Each panel =

```
UI + Manifest + Actions + Events + (Optional Backend)
```

---

### **3. Shared Substrate**

- Global state
- Theme tokens
- Config system

---

### **4. Agent Interface Layer**

- Structured API for reading/modifying system

---

### **Data Flow Model**

```text
User → Panel UI → Action → Event → Other Panels
                  ↑
                Agent
```