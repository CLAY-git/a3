config.eventcfg = {
    revokeOrder: function (data) {
        var self = this;
        var form = this.form
            var keyid = form.get('fyj_other_in__fyj_in_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_other_in__fyj_auditing');
        if (auditing != '3') {
            JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
            return;
        }
        var hdcall = function () {
            var endcall = function (data) {
                record.set("fyj_other_in__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_other_in&eventcode=revokeOrder&keyid=' + keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    putSound: function (data) {
        var self = this;
        var form = this.form;
		var keyid = form.get('fyj_other_in__fyj_in_id');
        var record = form.myRecord;
        //发送请求
        var params = 'funid=fyj_other_in&eventcode=putSound&keyid=' + keyid;
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
         var self = this;
        var form = this.form;
		var keyid = form.get('fyj_other_in__fyj_in_id');
        var record = form.myRecord;
        //发送请求
        var params = 'funid=fyj_other_in&eventcode=stopSound&keyid=' + keyid;
        Request.postRequest(params, null);
    }
}

config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    event.on('aftercreate', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });

};
