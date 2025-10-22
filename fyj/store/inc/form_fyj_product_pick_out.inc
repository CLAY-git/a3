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

config.eventcfg={
    revokeOrder:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_product_pick_out__fyj_out_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_product_pick_out__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert("该单据未审核，不能执行");
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_product_pick_out__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_product_pick_out&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,'确定撤回当前记录吗', function(btn) {
            if (btn == 'yes') hdcall();
        });   
	},
    setInvalid:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_product_pick_out__fyj_out_id');
        var fyj_auditing = form.get('fyj_product_pick_out__fyj_auditing');
        if(fyj_auditing!='0'){
            JxHint.alert(jx.project.tip109);//该单据已出库，不能执行
            return ;
        }
        var record = form.myRecord;
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_product_pick_out__fyj_out_state",'3');
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_product_pick_out&eventcode=setInvalid&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        hdcall();
	},
    showPick: function(){
        var self = this;
		var myform = this.form;
		var fyj_pick_id = myform.get("fyj_product_pick_out__fyj_pick_id");
        var nodeId='fyj_product_pick';
        var pageParam = {
            whereSql: 'fyj_pick_id = ?',
            whereValue: fyj_pick_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPickApply: function(){
        var self = this;
		var myform = this.form;
		var fyj_apply_id = myform.get("fyj_product_pick_out__fyj_apply_id");
        var nodeId='fyj_product_pick_apply';
        var pageParam = {
            whereSql: 'fyj_apply_id = ?',
            whereValue: fyj_apply_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showOutPick: function(){
        var self = this;
		var myform = this.form;
		var fyj_src_id = myform.get("fyj_product_pick_out__fyj_src_id");
		var fyj_src_type = myform.get("fyj_product_pick_out__fyj_src_type");
        var nodeId = '';
		var where_sql = "";
		if(fyj_src_type == '2'){
			nodeId = 'fyj_product_out';
			where_sql = 'fyj_out_id = ?';
		}else if(fyj_src_type == '3'){
			nodeId = 'fyj_other_out';
			where_sql = 'fyj_out_id = ?';
		}else if(fyj_src_type == '4'){
			nodeId = 'fyj_work_pick';
			where_sql = 'fyj_pick_id = ?';
		}else if(fyj_src_type == '5'){
			nodeId = 'fyj_pur_back';
			where_sql = 'fyj_back_id = ?';
		}else{
            JxHint.alert(jx.project.tip131);//此单据无来源单据
            return false;
        }
        var pageParam = {
            whereSql: where_sql,
            whereValue: fyj_src_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    }
}