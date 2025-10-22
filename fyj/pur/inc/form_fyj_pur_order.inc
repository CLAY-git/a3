config.initpage = function(formNode){
    var myForm = formNode.page.getForm();
	var event = formNode.event;
    
	event.on('aftercreate', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
 		grid.getStore().reload();
        self.refreshForm();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0) return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
    
    event.on('aftersave', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
 		grid.getStore().reload();
        self.refreshForm();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0) return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
    
    event.on('afteraudit', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
 		grid.getStore().reload();
        self.refreshForm();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0) return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
};

config.eventcfg={
    revokeOrder:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_pur_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_pur_order__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_pur_order__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_pur_order&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });   
	},
    createPurIn:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_pur_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_pur_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_pur_order__fyj_pur_state');
		if (state == '2') {
			JxHint.alert(jx.project.tip12); //已完成的不允许生成入库单
			return false;
		}
		if (state == '3') {
			JxHint.alert(jx.project.tip13); //已取消的不允许生成入库单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_pur_in';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_pur_order&eventcode=createPurIn&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
	createPurBack:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_pur_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_pur_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_pur_order__fyj_pur_state');
		if (state == '3') {
			JxHint.alert(jx.project.tip14); //已取消的不允许生成退货单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
             var back_where_sql = data.back_where_sql;
            //有生成退货单,打开退货单页面
            if (back_where_sql && back_where_sql != '') {
                var nodeId = 'fyj_pur_back';
                var pageParam = {
                    whereSql: back_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_pur_order&eventcode=createPurBack&keyid='+keyid;
		Request.postRequest(params, endcall);
	}
}