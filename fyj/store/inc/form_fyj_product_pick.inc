config.eventcfg={
    assignDet:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_product_pick__fyj_pick_id');
        var record = form.myRecord;
        var fyj_assign_state = form.get('fyj_product_pick__fyj_assign_state');
        if(fyj_assign_state!='1'){
            JxHint.alert("该单据已分配完成，不能执行");
            return ;
        }
        var fyj_pick_state = form.get('fyj_product_pick__fyj_pick_state');
        if(fyj_pick_state!='1'){
            JxHint.alert("该单据已拣货完成，不能执行");
            return ;
        }
        var fyj_auditing = form.get('fyj_product_pick__fyj_auditing');
        if(fyj_auditing=='0'){
            JxHint.alert("该单据已作废，不能执行");
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_product_pick__fyj_assign_state", data.fyj_assign_state);
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_product_pick&eventcode=assignDet&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        hdcall();
	},
    pickStop:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_product_pick__fyj_pick_id');
        var record = form.myRecord;
        var fyj_pick_state = form.get('fyj_product_pick__fyj_pick_state');
        if(fyj_pick_state!='1'){
            JxHint.alert("该单据已拣货完成，不能执行");
            return ;
        }
        var fyj_auditing = form.get('fyj_product_pick__fyj_auditing');
        if(fyj_auditing=='0'){
            JxHint.alert("该单据已作废，不能执行");
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_product_pick__fyj_pick_state", "2");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_product_pick&eventcode=pickStop&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        hdcall();
	},
    setInvalid:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_product_pick__fyj_pick_id');
        var fyj_auditing = form.get('fyj_product_pick__fyj_auditing');
        if(fyj_auditing=='0'){
            JxHint.alert("该单据已作废，不能执行");
            return ;
        }
        var record = form.myRecord;
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_product_pick__fyj_auditing",'0');
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_product_pick&eventcode=setInvalid&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        hdcall();
	},
    showPickOut: function(){
        var self = this;
		var myform = this.form;
		var fyj_pick_id = myform.get("fyj_product_pick__fyj_pick_id");
        var nodeId='fyj_product_pick_out';
        var pageParam = {
            whereSql: 'fyj_pick_id = ?',
            whereValue: fyj_pick_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showOutPick: function(){
        var self = this;
		var myform = this.form;
		var fyj_src_id = myform.get("fyj_product_pick__fyj_src_id");
		var fyj_src_type = myform.get("fyj_product_pick__fyj_src_type");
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
    },
    showPickApply: function(){
        var self = this;
		var myform = this.form;
		var fyj_apply_id = myform.get("fyj_product_pick__fyj_apply_id");
        var nodeId='fyj_product_pick_apply';
        var pageParam = {
            whereSql: 'fyj_apply_id = ?',
            whereValue: fyj_apply_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    startSound: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_product_pick__fyj_pick_id');
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_pick_det&key_name=fyj_pick_id&location_name=fyj_location_id&control_type=1&keyIds=' + keyid;
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_product_pick__fyj_pick_id');
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_pick_det&key_name=fyj_pick_id&location_name=fyj_location_id&control_type=2&keyIds=' + keyid;
        Request.postRequest(params, null);
    }
}