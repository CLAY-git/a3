config.eventcfg = {
    syncdata: function(){
        var self = this;
        var hdcall = function(){
            var params = 'funid=fyj_account_init&eventcode=syncdata';
            var endcall = function(data) {
                self.grid.getStore().reload();
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.tip48, function(btn) {//确认同步初始化数据？
			if (btn == 'yes') hdcall();
		});
    }
}