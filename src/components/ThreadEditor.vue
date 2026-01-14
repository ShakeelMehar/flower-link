<template>
  <form @submit.prevent="save">
    <div class="form-group">
      <label for="thread_title">Title:</label>
      <input
        v-model="form.title"
        type="text"
        id="thread_title"
        class="form-input"
        name="title"
      />
    </div>

    <div class="form-group">
      <label for="thread_content">Content:</label>
      <textarea
        v-model="form.text"
        id="thread_content"
        class="form-input"
        name="content"
        rows="8"
        cols="140"
      ></textarea>
    </div>

    <div class="btn-group">
      <button @click.prevent="cancel" class="btn btn-ghost">Cancel</button>
      <button class="btn btn-blue" type="submit" name="Publish">
        {{ isUpdate ? "Update" : "Publish" }}
      </button>
    </div>
  </form>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: "",
    },
    text: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      form: {
        title: this.title,
        text: this.text,
      },
    };
  },
  computed: {
    isUpdate() {
      return !!this.title;
    },
  },
  methods: {
    save() {
      this.$emit("save", { title: this.form.title, text: this.form.text });
    },
    cancel() {
      this.$emit("cancel");
    },
  },
};
</script>

<style scoped>
.form-group {
  margin-bottom: 20px;
}
.form-input {
  width: 100%;
  padding: 10px;
  border: 1px solid rgb(167, 166, 179);
  background-color: var(--color-background-soft);
  border-radius: 6px;
  font-size: 16px;
  font-family: inherit;
  color: inherit;
}
.btn-group {
  display: flex;
  justify-content: flex-end;
}
.btn {
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
}
.btn-ghost {
  border: 1px solid var(--color-border);
  background-color: transparent;
  color: var(--color-text);
}
.btn-blue {
  background-color: var(--color-primary);
  color: white;
  border: none;
  margin-left: 10px;
}
.btn-blue:hover {
  background-color: var(--color-primary-dark);
}
.btn-ghost:hover {
  background-color: var(--color-background-mute);
}
.btn:focus {
  outline: none;
}
.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-input::placeholder {
  color: var(--color-text-subtle);
}
.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
.form-group textarea {
  resize: vertical;
}
</style>
