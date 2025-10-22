config.eventcfg={
    showPick: function(){
        var self = this;
		var myform = this.form;
		var fyj_pick_id = myform.get("fyj_product_pick_app__fyj_pick_id");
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
		var fyj_apply_id = myform.get("fyj_product_pick_app__fyj_apply_id");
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
		var fyj_src_id = myform.get("fyj_product_pick_app__fyj_src_id");
		var fyj_src_type = myform.get("fyj_product_pick_app__fyj_src_type");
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