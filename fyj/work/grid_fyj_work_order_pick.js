Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'子件货品编码', width:167, sortable:true}, field:{name:'fyj_work_order_pick__fyj_product_code',type:'string'}},
	{col:{header:'子件货品名称', width:162, sortable:true}, field:{name:'fyj_work_order_pick__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:130, sortable:true}, field:{name:'fyj_work_order_pick__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:144, sortable:true}, field:{name:'fyj_work_order_pick__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:45, sortable:true}, field:{name:'fyj_work_order_pick__fyj_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_work_order_pick__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order_pick__fyj_type_code',type:'string'}},
	{col:{header:'库存可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_total_use_store_work__fyj_store_use_num',type:'float'}},
	{col:{header:'需求数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_pick__fyj_need_num',type:'float'}},
	{col:{header:'已领料数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_pick__fyj_yet_num',type:'float'}},
	{col:{header:'未领数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_pick__fyj_not_num',type:'float'}},
	{col:{header:'超领数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_pick__fyj_more_num',type:'float'}},
	{col:{header:'领料数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_pick__fyj_pick_num',type:'float'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_pick__fyj_det_id',type:'string'}},
	{col:{header:'子件货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_pick__fyj_product_id',type:'string'}},
	{col:{header:'工单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_pick__fyj_work_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order_pick__fyj_type_id',type:'string'}},
	{col:{header:'退料数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_pick__fyj_back_num',type:'float'}},
	{col:{header:'用料数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order_pick__fyj_use_num',type:'float'}},
	{col:{header:'备注', width:188, sortable:true}, field:{name:'fyj_work_order_pick__fyj_memo',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_order_pick'
	};
	
	
	config.eventcfg = {
    work_pick_apply: function(){
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_order_pick__fyj_det_id');
			det_ids += '&keyid=' + det_id
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_work_id = pform.get('fyj_work_order__fyj_work_id');
        var params = 'funid=fyj_work_order_pick' + det_ids + '&fyj_work_id=' + fyj_work_id;
        params += '&pagetype=grid&eventcode=work_pick_apply';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_pick_apply';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			this.grid.getStore().reload();
		};
        //发送请求
		Request.postRequest(params, endcall);
    },
    work_replenish: function(){
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_order_pick__fyj_det_id');
			det_ids += '&keyid=' + det_id
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_work_id = pform.get('fyj_work_order__fyj_work_id');
        var params = 'funid=fyj_work_order_pick' + det_ids + '&fyj_work_id=' + fyj_work_id;
        params += '&pagetype=grid&eventcode=work_replenish';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_replenish';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			this.grid.getStore().reload();
		};
        //发送请求
		Request.postRequest(params, endcall);
    },
    work_replenish_back: function(){
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_order_pick__fyj_det_id');
			det_ids += '&keyid=' + det_id;
            var fyj_more_num = records[i].get('fyj_work_order_pick__fyj_more_num');
            if (fyj_more_num <= 0){
                JxHint.alert(jx.project.tip147);
				return;
            }
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_work_id = pform.get('fyj_work_order__fyj_work_id');
        var params = 'funid=fyj_work_order_pick' + det_ids + '&fyj_work_id=' + fyj_work_id;
        params += '&pagetype=grid&eventcode=work_replenish_back';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_replenish_back';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			this.grid.getStore().reload();
		};
        //发送请求
		Request.postRequest(params, endcall);
    }
}
		
	return new Jxstar.GridNode(config);
}