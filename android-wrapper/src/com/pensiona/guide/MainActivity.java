package com.pensiona.guide;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ScrollView;
import android.widget.TextView;

public class MainActivity extends Activity {
    private static final String START_URL = "file:///android_asset/www/index.html";
    private WebView webView;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#F4F8FB"));

        try {
            webView = new WebView(this);
            webView.setBackgroundColor(Color.parseColor("#F4F8FB"));
            webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
            webView.setLayoutParams(new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            ));

            WebSettings settings = webView.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setDomStorageEnabled(true);
            settings.setAllowFileAccess(true);
            settings.setAllowContentAccess(true);
            settings.setLoadWithOverviewMode(true);
            settings.setUseWideViewPort(true);
            settings.setBuiltInZoomControls(false);
            settings.setDisplayZoomControls(false);
            settings.setTextZoom(100);
            settings.setCacheMode(WebSettings.LOAD_DEFAULT);

            try {
                settings.setMediaPlaybackRequiresUserGesture(false);
            } catch (Throwable ignored) {
            }

            webView.setWebViewClient(new WebViewClient() {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, String url) {
                    if (url != null && url.startsWith("file:///android_asset/")) {
                        return false;
                    }
                    return true;
                }

                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    if (request != null && request.getUrl() != null) {
                        String url = request.getUrl().toString();
                        if (url.startsWith("file:///android_asset/")) {
                            return false;
                        }
                    }
                    return true;
                }

                @Override
                public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                    if (request != null && request.isForMainFrame()) {
                        String desc = (error != null && error.getDescription() != null)
                            ? error.getDescription().toString()
                            : "Unable to load local Pensiona pages.";
                        showFallbackScreen("Pensiona failed to load", desc);
                    }
                }
            });

            webView.setWebChromeClient(new WebChromeClient());

            root.addView(webView);
            setContentView(root);

            applySystemBarsSafely();
            webView.loadUrl(START_URL);
        } catch (Throwable t) {
            showFallbackScreen(
                "Pensiona could not start WebView",
                String.valueOf(t.getClass().getSimpleName()) + ": " + String.valueOf(t.getMessage())
                    + "\n\nPlease make sure 'Android System WebView' is enabled and updated on your device, then reopen Pensiona."
            );
        }
    }

    private void applySystemBarsSafely() {
        try {
            Window window = getWindow();
            if (window == null) return;
            window.setStatusBarColor(Color.parseColor("#0F2A4A"));
            window.setNavigationBarColor(Color.parseColor("#FFFFFF"));
            View decor = window.getDecorView();
            if (decor != null && Build.VERSION.SDK_INT >= 26) {
                decor.post(new Runnable() {
                    @Override
                    public void run() {
                        try {
                            int flags = decor.getSystemUiVisibility();
                            flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                            decor.setSystemUiVisibility(flags);
                        } catch (Throwable ignored) {
                        }
                    }
                });
            }
        } catch (Throwable ignored) {
        }
    }

    private void showFallbackScreen(String title, String detail) {
        try {
            ScrollView scroll = new ScrollView(this);
            scroll.setBackgroundColor(Color.parseColor("#0F2A4A"));

            TextView tv = new TextView(this);
            int pad = (int) (24 * getResources().getDisplayMetrics().density);
            tv.setPadding(pad, pad * 2, pad, pad);
            tv.setTextColor(Color.WHITE);
            tv.setTextSize(16f);
            tv.setGravity(Gravity.START);
            tv.setText("Pensiona\n\n" + title + "\n\n" + detail);

            scroll.addView(tv);
            setContentView(scroll);
        } catch (Throwable ignored) {
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            try {
                webView.onResume();
            } catch (Throwable ignored) {
            }
        }
    }

    @Override
    protected void onPause() {
        if (webView != null) {
            try {
                webView.onPause();
            } catch (Throwable ignored) {
            }
        }
        super.onPause();
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            finish();
            return;
        }
        try {
            webView.evaluateJavascript(
                "(function(){ return (window.pensionaGoBack && window.pensionaGoBack()) ? 'handled' : 'exit'; })()",
                new ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        if (!"\"handled\"".equals(value)) {
                            finish();
                        }
                    }
                }
            );
        } catch (Throwable t) {
            finish();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            try {
                webView.stopLoading();
                webView.destroy();
            } catch (Throwable ignored) {
            }
            webView = null;
        }
        super.onDestroy();
    }
}
