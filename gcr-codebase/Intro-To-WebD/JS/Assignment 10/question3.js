$(document).ready(function () {
  const API_URL = "http://localhost:3003/tasks";
  const $filterSelect = $("#filterSelect");
  const $taskList = $("#taskList");
  const $loading = $("#loadingIndicator");
  const $errorBanner = $("#errorBanner");

  function escapeHtml(value) {
    return $("<div>").text(String(value ?? "")).html();
  }

  /**
   * Renders the task list items with checkboxes and priority badges.
   * @param {Array<Object>} tasks
   */
  function renderTasks(tasks) {
    $taskList.empty();

    if (!tasks || tasks.length === 0) {
      $taskList.html('<li class="empty-state">No tasks match the selected filter.</li>');
      return;
    }

    const itemsHtml = tasks
      .map((task) => {
        const checkedAttr = task.completed ? "checked" : "";
        const completedClass = task.completed ? "task-completed" : "";
        const priorityClass = `priority-${escapeHtml(task.priority)}`;

        return `
          <li class="task-item" data-id="${task.id}">
            <label class="task-label">
              <input type="checkbox" class="task-checkbox" ${checkedAttr} />
              <span class="task-title ${completedClass}">${escapeHtml(task.title)}</span>
            </label>
            <span class="priority-badge ${priorityClass}">${escapeHtml(task.priority)}</span>
          </li>
        `;
      })
      .join("");

    $taskList.html(itemsHtml);
  }

  /**
   * Loads tasks from JSON Server using the selected filter query parameter.
   * @param {string} filterQuery
   */
  function loadTasks(filterQuery) {
    $errorBanner.addClass("hidden").text("");
    $loading.removeClass("hidden");

    const url = filterQuery && filterQuery !== "all" ? `${API_URL}?${filterQuery}` : API_URL;

    $.ajax({
      url: url,
      method: "GET",
      dataType: "json",
      success: function (tasks) {
        renderTasks(tasks);
      },
      error: function () {
        $taskList.empty();
        $errorBanner
          .removeClass("hidden")
          .text("Unable to reach JSON Server on port 3003. Run `npm run start:q3` inside Assignment 10.");
      },
      complete: function () {
        $loading.addClass("hidden");
      }
    });
  }

  // Reload list on dropdown change
  $filterSelect.on("change", function () {
    loadTasks($(this).val());
  });

  // Send PATCH request when a task checkbox is clicked
  $taskList.on("change", ".task-checkbox", function () {
    const $checkbox = $(this);
    const $item = $checkbox.closest(".task-item");
    const $title = $item.find(".task-title");
    const taskId = $item.data("id");
    const newCompleted = $checkbox.is(":checked");

    $errorBanner.addClass("hidden").text("");
    $title.toggleClass("task-completed", newCompleted);

    $.ajax({
      url: `${API_URL}/${taskId}`,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: newCompleted }),
      error: function () {
        // Revert checkbox and styling if PATCH fails
        $checkbox.prop("checked", !newCompleted);
        $title.toggleClass("task-completed", !newCompleted);
        $errorBanner
          .removeClass("hidden")
          .text(`Failed to update task #${taskId}. Changes were reverted.`);
      }
    });
  });

  // Initial load
  loadTasks("all");
});
