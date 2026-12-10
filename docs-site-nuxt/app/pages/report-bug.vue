<script setup lang="ts">
const route = useRoute();
const title = ref("");
const details = ref("");
const preparedIssueUrl = ref("");

useHead({ title: "Report a documentation bug" });

function prepareIssue() {
  const siteUrl = "https://nostylecss.byfaraaz.com";
  const sourcePath =
    typeof route.query.page === "string" ? route.query.page : "/";
  const sourceUrl = new URL(sourcePath, siteUrl);
  const docsPage =
    sourceUrl.origin === siteUrl
      ? new URL(sourceUrl.pathname, siteUrl).href
      : `${siteUrl}/`;
  const body = [
    "### Documentation page",
    docsPage,
    "",
    "### What happened?",
    details.value.trim(),
  ].join("\n");
  const issueUrl = new URL("https://github.com/fvrvz/nostyle-css/issues/new");
  issueUrl.searchParams.set("title", title.value.trim());
  issueUrl.searchParams.set("labels", "bug,documentation");
  issueUrl.searchParams.set("body", body);
  preparedIssueUrl.value = issueUrl.toString();
}
</script>

<template>
  <section class="mx-auto max-w-2xl">
    <h1 id="report-bug-title" class="text-3xl font-bold tracking-tight">
      Report a documentation bug
    </h1>
    <p class="mt-3 text-muted">
      Tell us what went wrong. We’ll open a prefilled issue draft on GitHub so
      you can review it and submit it there. You’ll need to be signed in to
      GitHub.
    </p>
    <p id="report-bug-privacy" class="mt-2 text-sm text-muted">
      The issue will be public. Don’t include passwords, API keys, personal
      information, or other sensitive details.
    </p>

    <form
      action="https://github.com/fvrvz/nostyle-css/issues/new"
      method="get"
      target="_blank"
      rel="noopener noreferrer"
      aria-labelledby="report-bug-title"
      class="mt-8 flex flex-col gap-5"
      @submit.prevent="prepareIssue"
      @input="preparedIssueUrl = ''"
    >
      <input type="hidden" name="labels" value="bug,documentation" />

      <div class="flex flex-col gap-2">
        <label for="bug-title" class="font-medium">Short summary</label>
        <input
          id="bug-title"
          v-model="title"
          name="title"
          type="text"
          class="input"
          maxlength="120"
          required
          aria-describedby="bug-title-hint"
        />
        <p id="bug-title-hint" class="text-sm text-muted">
          Keep it concise; the title can be up to 120 characters.
        </p>
      </div>

      <div class="flex flex-col gap-2">
        <label for="bug-details" class="font-medium">What happened?</label>
        <textarea
          id="bug-details"
          v-model="details"
          name="body"
          class="input min-h-40"
          minlength="20"
          maxlength="5000"
          required
          aria-describedby="bug-details-hint"
        />
        <p id="bug-details-hint" class="text-sm text-muted">
          Include the steps you took and what you expected to happen.
        </p>
      </div>

      <button type="submit" class="btn btn-primary self-start">
        Prepare GitHub issue
      </button>
    </form>

    <div
      v-if="preparedIssueUrl"
      class="mt-6 rounded-lg border p-4"
      role="status"
      aria-live="polite"
    >
      <p class="mb-3">Your draft is ready. Review it before submitting.</p>
      <a
        :href="preparedIssueUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-secondary inline-flex items-center gap-2"
      >
        Review and submit on GitHub
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  </section>
</template>
